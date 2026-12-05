import { z } from 'zod';

export type AuthRole = 'RIDER' | 'DRIVER' | 'ADMIN';
export type AuthVehicleClass = 'BIKE' | 'SEDAN' | 'SUV';

export interface UserAccount {
  id: string; // UUID v4
  name: string;
  phone: string; // normalized phone
  email?: string; // lowercase trimmed (optional for Phone+OTP users)
  passwordHash?: string; // salt:hash using Node built-in crypto.scryptSync
  role: AuthRole;
  vehicleClass?: AuthVehicleClass;
  vehicleNumber?: string;
  vehiclePhoto?: string; // base64 data URI or URL
  createdAt: number;
}

export type PublicUserAccount = Omit<UserAccount, 'passwordHash'>;

export interface JwtPayload {
  sub: string;
  email?: string;
  phone?: string;
  name: string;
  role: AuthRole;
  iat: number;
  exp: number;
}

export interface AuthResponse {
  token: string;
  user: PublicUserAccount;
}

export const AuthRoleSchema = z.enum(['RIDER', 'DRIVER', 'ADMIN']);
export const AuthVehicleClassSchema = z.enum(['BIKE', 'SEDAN', 'SUV']);

export const RegisterSchema = z.object({
  name: z.string().trim().min(2, 'Name must be at least 2 characters').max(100),
  phone: z
    .string()
    .trim()
    .min(7, 'Phone number must be at least 7 characters')
    .max(20, 'Phone number must not exceed 20 characters'),
  email: z.string().trim().toLowerCase().email('Invalid email address').optional(),
  password: z.string().min(6, 'Password must be at least 6 characters').max(128).optional(),
  role: z.enum(['RIDER', 'DRIVER']).optional().default('RIDER'),
  vehicleClass: AuthVehicleClassSchema.optional(),
  vehicleNumber: z.string().trim().min(2).max(30).optional(),
  vehiclePhoto: z.string().max(7_000_000).optional(),
});

export type RegisterDto = z.infer<typeof RegisterSchema>;

export const LoginSchema = z.object({
  email: z.string().trim().toLowerCase().email('Invalid email address'),
  password: z.string().min(1, 'Password is required'),
});

export type LoginDto = z.infer<typeof LoginSchema>;

export const OtpRequestSchema = z.object({
  phone: z
    .string()
    .trim()
    .min(7, 'Phone number must be at least 7 digits')
    .max(20, 'Phone number must not exceed 20 characters'),
  role: z.enum(['RIDER', 'DRIVER']).optional().default('RIDER'),
});

export type OtpRequestDto = z.infer<typeof OtpRequestSchema>;

export const OtpVerifySchema = z.object({
  phone: z
    .string()
    .trim()
    .min(7, 'Phone number must be at least 7 digits')
    .max(20, 'Phone number must not exceed 20 characters'),
  otp: z.string().trim().regex(/^\d{6}$/, 'OTP must be a 6-digit numeric code'),
  role: z.enum(['RIDER', 'DRIVER']).optional().default('RIDER'),
  name: z.string().trim().min(2, 'Name must be at least 2 characters').max(100).optional(),
  vehicleClass: AuthVehicleClassSchema.optional(),
  vehicleNumber: z.string().trim().min(2).max(30).optional(),
  vehiclePhoto: z.string().max(7_000_000).optional(),
});

export type OtpVerifyDto = z.infer<typeof OtpVerifySchema>;
