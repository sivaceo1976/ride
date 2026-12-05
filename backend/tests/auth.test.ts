import { describe, it, expect, beforeEach } from 'vitest';
import { InMemoryRedisClient } from '../src/services/redis/in-memory-redis.js';
import {
  AuthConflictError,
  AuthService,
  AuthUnauthorizedError,
  AuthController,
  authenticateJwt,
  requireRole,
} from '../src/modules/auth/index.js';

function createMockRes() {
  const res: any = {
    statusCode: 200,
    body: undefined,
    status(code: number) {
      this.statusCode = code;
      return this;
    },
    json(payload: unknown) {
      this.body = payload;
      return this;
    },
  };
  return res;
}

describe('Auth Module (JWT + Redis Persistence)', () => {
  let redis: InMemoryRedisClient;
  let authService: AuthService;
  let controller: AuthController;

  beforeEach(() => {
    redis = new InMemoryRedisClient();
    authService = new AuthService(redis, { jwtSecret: 'test-secret-key' });
    controller = new AuthController(authService);
  });

  it('registers a rider by default with normalized email/phone and scrypt password hash', async () => {
    const result = await authService.register({
      name: 'Alice Rider',
      phone: '+1 (555) 123-4567',
      email: '  Alice@Example.COM ',
      password: 'password123',
      role: 'RIDER',
    });

    expect(result.token).toBeTruthy();
    expect(result.user.role).toBe('RIDER');
    expect(result.user.email).toBe('alice@example.com');
    expect(result.user.phone).toBe('+15551234567');
    expect((result.user as any).passwordHash).toBeUndefined();

    const payload = authService.verifyToken(result.token);
    expect(payload.sub).toBe(result.user.id);
    expect(payload.role).toBe('RIDER');
    expect(payload.email).toBe('alice@example.com');
  });

  it('supports DRIVER registration for driver-web readiness', async () => {
    const result = await authService.register({
      name: 'Bob Driver',
      phone: '+15559876543',
      email: 'bob.driver@example.com',
      password: 'driverpass99',
      role: 'DRIVER',
      vehicleClass: 'SEDAN',
      vehicleNumber: 'ca-7788',
    });

    expect(result.user.role).toBe('DRIVER');
    expect(result.user.vehicleClass).toBe('SEDAN');
    expect(result.user.vehicleNumber).toBe('CA-7788');
  });

  it('rejects duplicate email or duplicate normalized phone', async () => {
    await authService.register({
      name: 'First User',
      phone: '+1-555-222-3333',
      email: 'dup@example.com',
      password: 'secret123',
      role: 'RIDER',
    });

    await expect(
      authService.register({
        name: 'Second User',
        phone: '+1-555-999-0000',
        email: 'DUP@example.com',
        password: 'secret123',
        role: 'RIDER',
      })
    ).rejects.toThrow(AuthConflictError);

    await expect(
      authService.register({
        name: 'Third User',
        phone: '+1 (555) 222-3333',
        email: 'other@example.com',
        password: 'secret123',
        role: 'RIDER',
      })
    ).rejects.toThrow(AuthConflictError);
  });

  it('authenticates valid login credentials and rejects invalid ones', async () => {
    await authService.register({
      name: 'Charlie',
      phone: '+15553334444',
      email: 'charlie@example.com',
      password: 'correct-horse-battery',
      role: 'RIDER',
    });

    const loginRes = await authService.login({
      email: 'CHARLIE@example.com',
      password: 'correct-horse-battery',
    });
    expect(loginRes.user.name).toBe('Charlie');
    expect(loginRes.token).toBeTruthy();

    await expect(
      authService.login({
        email: 'charlie@example.com',
        password: 'wrong-password',
      })
    ).rejects.toThrow(AuthUnauthorizedError);
  });

  it('rejects tampered or expired JWT tokens', async () => {
    const expiredService = new AuthService(redis, {
      jwtSecret: 'test-secret-key',
      jwtTtlSeconds: -10,
    });
    const { token } = await expiredService.register({
      name: 'Expired User',
      phone: '+15554445555',
      email: 'expired@example.com',
      password: 'password123',
      role: 'RIDER',
    });

    expect(() => authService.verifyToken(token)).toThrow(AuthUnauthorizedError);
    expect(() => authService.verifyToken(`${token}tampered`)).toThrow(AuthUnauthorizedError);
  });

  it('seeds default ADMIN user and blocks public ADMIN registration via controller', async () => {
    const admin = await authService.seedDefaultAdmin();
    expect(admin.role).toBe('ADMIN');

    const adminLogin = await authService.login({
      email: admin.email || 'admin@veloce.ai',
      password: process.env.ADMIN_PASSWORD || 'admin123',
    });
    expect(adminLogin.user.role).toBe('ADMIN');

    const req: any = {
      body: {
        name: 'Sneaky Admin',
        phone: '+15556667777',
        email: 'sneaky@example.com',
        password: 'password123',
        role: 'ADMIN',
      },
    };
    const res = createMockRes();
    await controller.register(req, res);
    expect(res.statusCode).toBe(403);
  });

  it('enforces authenticateJwt and requireRole middleware', async () => {
    const { token } = await authService.register({
      name: 'Rider One',
      phone: '+15557778888',
      email: 'rider1@example.com',
      password: 'password123',
      role: 'RIDER',
    });

    const authMw = authenticateJwt(authService);
    const adminOnly = requireRole('ADMIN');

    // Missing token -> 401
    const unauthRes = createMockRes();
    let nextCalled = false;
    authMw({ headers: {} } as any, unauthRes, () => {
      nextCalled = true;
    });
    expect(unauthRes.statusCode).toBe(401);
    expect(nextCalled).toBe(false);

    // Valid RIDER token -> passes authMw, blocked by requireRole('ADMIN') with 403
    const riderReq: any = { headers: { authorization: `Bearer ${token}` } };
    const riderRes = createMockRes();
    authMw(riderReq, riderRes, () => {
      nextCalled = true;
    });
    expect(nextCalled).toBe(true);
    expect(riderReq.user.role).toBe('RIDER');

    const roleRes = createMockRes();
    let roleNextCalled = false;
    adminOnly(riderReq, roleRes, () => {
      roleNextCalled = true;
    });
    expect(roleRes.statusCode).toBe(403);
    expect(roleNextCalled).toBe(false);
  });
});

describe('Ride Request Auth Protection (createRideRouter)', () => {
  it('enforces RIDER JWT and binds riderId to req.user.sub', async () => {
    const { createRideRouter } = await import('../src/modules/rides/ride.controller.js');
    const redis = new InMemoryRedisClient();
    const authService = new AuthService(redis, { jwtSecret: 'ride-auth-test-secret' });

    let capturedDto: any = null;
    const mockRideService: any = {
      requestRide: async (dto: any) => {
        capturedDto = dto;
        return { id: '11111111-1111-4111-8111-111111111111', ...dto };
      },
    };

    const router = createRideRouter(mockRideService, authService);
    const postRequestLayer = router.stack.find(
      (layer: any) => layer.route?.path === '/request' && layer.route?.methods?.post
    );
    expect(postRequestLayer).toBeDefined();

    const handlers = postRequestLayer!.route!.stack.map((s: any) => s.handle);
    const runChain = async (req: any, res: any) => {
      for (const fn of handlers) {
        let nextCalled = false;
        await fn(req, res, () => {
          nextCalled = true;
        });
        if (!nextCalled) break;
      }
    };

    const validBody = {
      riderId: '99999999-9999-4999-8999-999999999999', // spoofed riderId
      pickupAddress: '100 Market St, SF',
      pickupLocation: { lat: 37.7749, lng: -122.4194 },
      dropoffAddress: '500 Howard St, SF',
      dropoffLocation: { lat: 37.7849, lng: -122.4094 },
      vehicleClass: 'SEDAN',
    };

    // 1. Unauthenticated -> 401
    const unauthRes = createMockRes();
    await runChain({ headers: {}, body: validBody }, unauthRes);
    expect(unauthRes.statusCode).toBe(401);

    // 2. DRIVER token -> 403
    const driverAuth = await authService.register({
      name: 'Driver Bob',
      phone: '+15551112222',
      email: 'driver-bob@example.com',
      password: 'password123',
      role: 'DRIVER',
    });
    const driverRes = createMockRes();
    await runChain(
      { headers: { authorization: `Bearer ${driverAuth.token}` }, body: validBody },
      driverRes
    );
    expect(driverRes.statusCode).toBe(403);

    // 3. RIDER token -> 201 and riderId overridden to authenticated user ID
    const riderAuth = await authService.register({
      name: 'Rider Alice',
      phone: '+15553334444',
      email: 'rider-alice@example.com',
      password: 'password123',
      role: 'RIDER',
    });
    const riderRes = createMockRes();
    await runChain(
      { headers: { authorization: `Bearer ${riderAuth.token}` }, body: validBody },
      riderRes
    );
    expect(riderRes.statusCode).toBe(201);
    expect(capturedDto.riderId).toBe(riderAuth.user.id);
    expect(capturedDto.riderId).not.toBe(validBody.riderId);
  });
});

describe('Driver Reject Endpoint with optionalJwt (createRideRouter)', () => {
  it('accepts authenticated DRIVER JWT on POST /:id/reject and triggers rejectRide', async () => {
    const { createRideRouter } = await import('../src/modules/rides/ride.controller.js');
    const redis = new InMemoryRedisClient();
    const authService = new AuthService(redis, { jwtSecret: 'reject-test-secret' });

    let rejectedArgs: { rideId: string; driverId: string } | null = null;
    const mockRideService: any = {
      rejectRide: async (rideId: string, driverId: string) => {
        rejectedArgs = { rideId, driverId };
      },
    };

    const router = createRideRouter(mockRideService, authService);
    const rejectLayer = router.stack.find(
      (layer: any) => layer.route?.path === '/:id/reject' && layer.route?.methods?.post
    );
    expect(rejectLayer).toBeDefined();

    const handlers = rejectLayer!.route!.stack.map((s: any) => s.handle);
    const runChain = async (req: any, res: any) => {
      for (const fn of handlers) {
        let nextCalled = false;
        await fn(req, res, () => {
          nextCalled = true;
        });
        if (!nextCalled) break;
      }
    };

    const driverAuth = await authService.register({
      name: 'Driver Rejector',
      phone: '+15558889999',
      email: 'driver-reject@example.com',
      password: 'password123',
      role: 'DRIVER',
      vehicleClass: 'SEDAN',
      vehicleNumber: 'TN-29-AB-1234',
    });

    const res = createMockRes();
    await runChain(
      {
        headers: { authorization: `Bearer ${driverAuth.token}` },
        params: { id: '22222222-2222-4222-8222-222222222222' },
        body: {},
      },
      res
    );

    expect(res.statusCode).toBe(200);
    expect(rejectedArgs).toEqual({
      rideId: '22222222-2222-4222-8222-222222222222',
      driverId: driverAuth.user.id,
    });
  });
});

describe('Phone + OTP Auth & Driver Vehicle Photo/Number', () => {
  let redis: InMemoryRedisClient;
  let authService: AuthService;
  let controller: AuthController;

  beforeEach(() => {
    redis = new InMemoryRedisClient();
    authService = new AuthService(redis, { jwtSecret: 'otp-test-secret' });
    controller = new AuthController(authService);
  });

  it('normalizes 10-digit Indian phone numbers, issues 6-digit devOtp, and registers/logs in a RIDER', async () => {
    const reqOtpRes = createMockRes();
    await controller.requestOtp(
      { body: { phone: '9876543210', role: 'RIDER' } } as any,
      reqOtpRes
    );
    expect(reqOtpRes.statusCode).toBe(200);
    expect(reqOtpRes.body.ok).toBe(true);
    expect(reqOtpRes.body.phone).toBe('+919876543210');
    expect(reqOtpRes.body.devOtp).toMatch(/^\d{6}$/);
    expect(reqOtpRes.body.isNewUser).toBe(true);

    // Wrong OTP rejected
    const badRes = createMockRes();
    await controller.verifyOtp(
      { body: { phone: '9876543210', otp: '999999', role: 'RIDER' } } as any,
      badRes
    );
    expect(badRes.statusCode).toBe(401);

    // Verify with devOtp and Rider name
    const verifyRes = createMockRes();
    await controller.verifyOtp(
      {
        body: {
          phone: '+91 98765 43210',
          otp: reqOtpRes.body.devOtp,
          role: 'RIDER',
          name: 'Priya Sharma',
        },
      } as any,
      verifyRes
    );
    expect(verifyRes.statusCode).toBe(200);
    expect(verifyRes.body.token).toBeTruthy();
    expect(verifyRes.body.user.name).toBe('Priya Sharma');
    expect(verifyRes.body.user.phone).toBe('+919876543210');
    expect(verifyRes.body.user.role).toBe('RIDER');

    // Subsequent login with test OTP "123456" returns same existing rider profile
    const reloginRes = createMockRes();
    await controller.verifyOtp(
      { body: { phone: '9876543210', otp: '123456', role: 'RIDER' } } as any,
      reloginRes
    );
    expect(reloginRes.statusCode).toBe(200);
    expect(reloginRes.body.user.id).toBe(verifyRes.body.user.id);
    expect(reloginRes.body.user.name).toBe('Priya Sharma');
  });

  it('registers a DRIVER via OTP with uppercased vehicleNumber and base64 vehiclePhoto', async () => {
    const reqOtpRes = createMockRes();
    await controller.requestOtp(
      { body: { phone: '+91 91234 56789', role: 'DRIVER' } } as any,
      reqOtpRes
    );
    expect(reqOtpRes.statusCode).toBe(200);

    const samplePhoto = 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/';
    const verifyRes = createMockRes();
    await controller.verifyOtp(
      {
        body: {
          phone: '9123456789',
          otp: reqOtpRes.body.devOtp,
          role: 'DRIVER',
          name: 'Karthik Raja',
          vehicleClass: 'SEDAN',
          vehicleNumber: ' tn   29 ab 1234 ',
          vehiclePhoto: samplePhoto,
        },
      } as any,
      verifyRes
    );

    expect(verifyRes.statusCode).toBe(200);
    expect(verifyRes.body.user.role).toBe('DRIVER');
    expect(verifyRes.body.user.name).toBe('Karthik Raja');
    expect(verifyRes.body.user.phone).toBe('+919123456789');
    expect(verifyRes.body.user.vehicleNumber).toBe('TN 29 AB 1234');
    expect(verifyRes.body.user.vehiclePhoto).toBe(samplePhoto);

    const fetched = await authService.getUserById(verifyRes.body.user.id);
    expect(fetched?.vehicleNumber).toBe('TN 29 AB 1234');
    expect(fetched?.vehiclePhoto).toBe(samplePhoto);
  });
});
