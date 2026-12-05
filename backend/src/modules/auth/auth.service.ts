import crypto from 'node:crypto';
import { IRedisClient } from '../../services/redis/redis.interface.js';
import {
  AuthResponse,
  AuthRole,
  JwtPayload,
  LoginDto,
  OtpRequestDto,
  OtpVerifyDto,
  PublicUserAccount,
  RegisterDto,
  UserAccount,
} from './auth.types.js';

export class AuthConflictError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'AuthConflictError';
  }
}

export class AuthUnauthorizedError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'AuthUnauthorizedError';
  }
}

export class AuthValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'AuthValidationError';
  }
}

const USER_KEY_PREFIX = 'auth:user:';
const EMAIL_KEY_PREFIX = 'auth:email:';
const PHONE_KEY_PREFIX = 'auth:phone:';
const OTP_KEY_PREFIX = 'auth:otp:';
const OTP_TTL_SECONDS = 5 * 60; // 5 minutes
const DEFAULT_JWT_TTL_SECONDS = 7 * 24 * 60 * 60; // 7 days

function base64UrlEncode(input: string | Buffer): string {
  return Buffer.from(input)
    .toString('base64')
    .replace(/=/g, '')
    .replace(/\+/g, '-')
    .replace(/\//g, '_');
}

function base64UrlDecode(input: string): string {
  const normalized = input.replace(/-/g, '+').replace(/_/g, '/');
  const padLen = (4 - (normalized.length % 4)) % 4;
  return Buffer.from(normalized + '='.repeat(padLen), 'base64').toString('utf8');
}

export function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

export function normalizePhone(phone: string): string {
  const trimmed = phone.trim();
  const hasPlus = trimmed.startsWith('+');
  const digits = trimmed.replace(/\D/g, '');
  if (hasPlus) {
    return `+${digits}`;
  }
  if (digits.length === 10) {
    return `+91${digits}`;
  }
  if (digits.length === 12 && digits.startsWith('91')) {
    return `+${digits}`;
  }
  return digits.length > 10 ? `+${digits}` : digits;
}

export function formatVehicleNumber(vehicleNumber: string): string {
  return vehicleNumber.trim().replace(/\s+/g, ' ').toUpperCase();
}

export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

export function verifyPassword(password: string, storedHash: string): boolean {
  const parts = storedHash.split(':');
  if (parts.length !== 2) return false;
  const [salt, expectedHex] = parts;
  if (!salt || !expectedHex) return false;

  const expectedBuf = Buffer.from(expectedHex, 'hex');
  const actualBuf = crypto.scryptSync(password, salt, 64);
  if (expectedBuf.length !== actualBuf.length) return false;
  return crypto.timingSafeEqual(expectedBuf, actualBuf);
}

export function sanitizeUser(user: UserAccount): PublicUserAccount {
  const { passwordHash: _passwordHash, ...publicUser } = user;
  return publicUser;
}

export class AuthService {
  private readonly jwtSecret: string;
  private readonly jwtTtlSeconds: number;

  constructor(
    private readonly redis: IRedisClient,
    options?: { jwtSecret?: string; jwtTtlSeconds?: number }
  ) {
    this.jwtSecret =
      options?.jwtSecret ||
      process.env.JWT_SECRET ||
      'veloce-dev-jwt-secret-change-in-production';
    this.jwtTtlSeconds = options?.jwtTtlSeconds ?? DEFAULT_JWT_TTL_SECONDS;
  }

  signToken(user: UserAccount): string {
    const now = Math.floor(Date.now() / 1000);
    const payload: JwtPayload = {
      sub: user.id,
      ...(user.email ? { email: user.email } : {}),
      phone: user.phone,
      name: user.name,
      role: user.role,
      iat: now,
      exp: now + this.jwtTtlSeconds,
    };

    const header = base64UrlEncode(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
    const body = base64UrlEncode(JSON.stringify(payload));
    const signingInput = `${header}.${body}`;
    const signature = base64UrlEncode(
      crypto.createHmac('sha256', this.jwtSecret).update(signingInput).digest()
    );

    return `${signingInput}.${signature}`;
  }

  verifyToken(token: string): JwtPayload {
    const parts = token.split('.');
    if (parts.length !== 3) {
      throw new AuthUnauthorizedError('Malformed authentication token');
    }

    const [headerB64, payloadB64, signatureB64] = parts;
    const signingInput = `${headerB64}.${payloadB64}`;
    const expectedSig = base64UrlEncode(
      crypto.createHmac('sha256', this.jwtSecret).update(signingInput).digest()
    );

    const actualBuf = Buffer.from(signatureB64, 'utf8');
    const expectedBuf = Buffer.from(expectedSig, 'utf8');
    if (
      actualBuf.length !== expectedBuf.length ||
      !crypto.timingSafeEqual(actualBuf, expectedBuf)
    ) {
      throw new AuthUnauthorizedError('Invalid authentication token signature');
    }

    let payload: JwtPayload;
    try {
      payload = JSON.parse(base64UrlDecode(payloadB64)) as JwtPayload;
    } catch {
      throw new AuthUnauthorizedError('Invalid authentication token payload');
    }

    const now = Math.floor(Date.now() / 1000);
    if (!payload.sub || !payload.role || typeof payload.exp !== 'number' || payload.exp <= now) {
      throw new AuthUnauthorizedError('Authentication token expired');
    }

    return payload;
  }

  async register(input: RegisterDto): Promise<AuthResponse> {
    const email = input.email ? normalizeEmail(input.email) : undefined;
    const phone = normalizePhone(input.phone);

    if (phone.replace(/\D/g, '').length < 7) {
      throw new AuthValidationError('Phone number must contain at least 7 digits');
    }

    const role: AuthRole = input.role === 'DRIVER' ? 'DRIVER' : 'RIDER';

    if (email) {
      const existingEmailId = await this.redis.get(`${EMAIL_KEY_PREFIX}${email}`);
      if (existingEmailId) {
        throw new AuthConflictError('An account with this email already exists');
      }
    }

    const existingPhoneId = await this.redis.get(`${PHONE_KEY_PREFIX}${role}:${phone}`);
    if (existingPhoneId) {
      throw new AuthConflictError('An account with this phone number already exists');
    }

    const user: UserAccount = {
      id: crypto.randomUUID(),
      name: input.name.trim(),
      phone,
      ...(email ? { email } : {}),
      ...(input.password ? { passwordHash: hashPassword(input.password) } : {}),
      role,
      ...(role === 'DRIVER' && input.vehicleClass ? { vehicleClass: input.vehicleClass } : {}),
      ...(role === 'DRIVER' && input.vehicleNumber
        ? { vehicleNumber: formatVehicleNumber(input.vehicleNumber) }
        : {}),
      ...(role === 'DRIVER' && input.vehiclePhoto ? { vehiclePhoto: input.vehiclePhoto } : {}),
      createdAt: Date.now(),
    };

    await this.saveUser(user);

    return {
      token: this.signToken(user),
      user: sanitizeUser(user),
    };
  }

  async login(input: LoginDto): Promise<AuthResponse> {
    const email = normalizeEmail(input.email);
    const userId = await this.redis.get(`${EMAIL_KEY_PREFIX}${email}`);
    if (!userId) {
      throw new AuthUnauthorizedError('Invalid email or password');
    }

    const raw = await this.redis.get(`${USER_KEY_PREFIX}${userId}`);
    if (!raw) {
      throw new AuthUnauthorizedError('Invalid email or password');
    }

    const user = JSON.parse(raw) as UserAccount;
    if (!user.passwordHash || !verifyPassword(input.password, user.passwordHash)) {
      throw new AuthUnauthorizedError('Invalid email or password');
    }

    return {
      token: this.signToken(user),
      user: sanitizeUser(user),
    };
  }

  async requestOtp(input: OtpRequestDto): Promise<{
    ok: true;
    phone: string;
    role: 'RIDER' | 'DRIVER';
    expiresInSeconds: number;
    isNewUser: boolean;
    devOtp?: string;
  }> {
    const phone = normalizePhone(input.phone);
    if (phone.replace(/\D/g, '').length < 7) {
      throw new AuthValidationError('Phone number must contain at least 7 digits');
    }

    const role: 'RIDER' | 'DRIVER' = input.role === 'DRIVER' ? 'DRIVER' : 'RIDER';
    const otp = String(crypto.randomInt(100000, 1000000));
    const otpKey = `${OTP_KEY_PREFIX}${role}:${phone}`;
    await this.redis.set(otpKey, otp, 'EX', OTP_TTL_SECONDS);

    const existingId =
      (await this.redis.get(`${PHONE_KEY_PREFIX}${role}:${phone}`)) ||
      (await this.redis.get(`${PHONE_KEY_PREFIX}${phone}`));

    const smsConfigured = Boolean(process.env.SMS_API_KEY || process.env.TWILIO_ACCOUNT_SID);
    if (process.env.NODE_ENV !== 'test') {
      console.log(`[OTP] (${role}) ${phone} -> ${otp} (expires in ${OTP_TTL_SECONDS}s)`);
    }

    return {
      ok: true,
      phone,
      role,
      expiresInSeconds: OTP_TTL_SECONDS,
      isNewUser: !existingId,
      ...(!smsConfigured ? { devOtp: otp } : {}),
    };
  }

  async verifyOtp(input: OtpVerifyDto): Promise<AuthResponse> {
    const phone = normalizePhone(input.phone);
    if (phone.replace(/\D/g, '').length < 7) {
      throw new AuthValidationError('Phone number must contain at least 7 digits');
    }

    const role: 'RIDER' | 'DRIVER' = input.role === 'DRIVER' ? 'DRIVER' : 'RIDER';
    const otpKey = `${OTP_KEY_PREFIX}${role}:${phone}`;
    const storedOtp = await this.redis.get(otpKey);

    const allowTestOtp =
      process.env.NODE_ENV !== 'production' || process.env.ALLOW_TEST_OTP === 'true';
    const submittedBuf = Buffer.from(input.otp, 'utf8');
    const matchesStored =
      Boolean(storedOtp) &&
      storedOtp!.length === input.otp.length &&
      crypto.timingSafeEqual(submittedBuf, Buffer.from(storedOtp!, 'utf8'));
    const matchesTestOtp = allowTestOtp && input.otp === '123456';

    if (!matchesStored && !matchesTestOtp) {
      throw new AuthUnauthorizedError('Invalid or expired OTP');
    }

    if (storedOtp) {
      await this.redis.del(otpKey);
    }

    const existingId = await this.redis.get(`${PHONE_KEY_PREFIX}${role}:${phone}`);
    if (existingId) {
      const raw = await this.redis.get(`${USER_KEY_PREFIX}${existingId}`);
      if (raw) {
        const existingUser = JSON.parse(raw) as UserAccount;
        let updated = false;
        if (input.name && input.name.trim().length >= 2) {
          existingUser.name = input.name.trim();
          updated = true;
        }
        if (role === 'DRIVER') {
          if (input.vehicleClass) {
            existingUser.vehicleClass = input.vehicleClass;
            updated = true;
          }
          if (input.vehicleNumber) {
            existingUser.vehicleNumber = formatVehicleNumber(input.vehicleNumber);
            updated = true;
          }
          if (input.vehiclePhoto) {
            existingUser.vehiclePhoto = input.vehiclePhoto;
            updated = true;
          }
        }
        if (updated) {
          await this.saveUser(existingUser);
        }
        return {
          token: this.signToken(existingUser),
          user: sanitizeUser(existingUser),
        };
      }
    }

    const last4 = phone.replace(/\D/g, '').slice(-4) || '0000';
    const user: UserAccount = {
      id: crypto.randomUUID(),
      name: input.name?.trim() || `${role === 'DRIVER' ? 'Driver' : 'Rider'} ${last4}`,
      phone,
      role,
      ...(role === 'DRIVER'
        ? {
            vehicleClass: input.vehicleClass || 'SEDAN',
            ...(input.vehicleNumber
              ? { vehicleNumber: formatVehicleNumber(input.vehicleNumber) }
              : {}),
            ...(input.vehiclePhoto ? { vehiclePhoto: input.vehiclePhoto } : {}),
          }
        : {}),
      createdAt: Date.now(),
    };

    await this.saveUser(user);

    return {
      token: this.signToken(user),
      user: sanitizeUser(user),
    };
  }

  async getUserById(userId: string): Promise<PublicUserAccount | null> {
    const raw = await this.redis.get(`${USER_KEY_PREFIX}${userId}`);
    if (!raw) return null;
    const user = JSON.parse(raw) as UserAccount;
    return sanitizeUser(user);
  }

  async seedDefaultAdmin(): Promise<PublicUserAccount> {
    const email = normalizeEmail(process.env.ADMIN_EMAIL || 'admin@veloce.ai');
    const existingId = await this.redis.get(`${EMAIL_KEY_PREFIX}${email}`);
    if (existingId) {
      const existing = await this.getUserById(existingId);
      if (existing) return existing;
    }

    const password = process.env.ADMIN_PASSWORD || 'admin123';
    const phone = normalizePhone(process.env.ADMIN_PHONE || '+15550000001');
    const adminUser: UserAccount = {
      id: '00000000-0000-4000-8000-000000000001',
      name: 'Fleet Operations Admin',
      phone,
      email,
      passwordHash: hashPassword(password),
      role: 'ADMIN',
      createdAt: Date.now(),
    };

    await this.saveUser(adminUser);
    return sanitizeUser(adminUser);
  }

  private async saveUser(user: UserAccount): Promise<void> {
    await this.redis.set(`${USER_KEY_PREFIX}${user.id}`, JSON.stringify(user));
    if (user.email) {
      await this.redis.set(`${EMAIL_KEY_PREFIX}${user.email}`, user.id);
    }
    await this.redis.set(`${PHONE_KEY_PREFIX}${user.role}:${user.phone}`, user.id);
    await this.redis.set(`${PHONE_KEY_PREFIX}${user.phone}`, user.id);
  }
}
