import { z } from 'zod';

/**
 * Mirrored Zod schemas from backend/src/modules/ for end-to-end type safety.
 */

export enum VehicleClass {
  BIKE = 'BIKE',
  SEDAN = 'SEDAN',
  SUV = 'SUV',
}

export const VehicleClassSchema = z.nativeEnum(VehicleClass);

export enum RideStatus {
  REQUESTED = 'REQUESTED',
  SEARCHING_DRIVER = 'SEARCHING_DRIVER',
  ASSIGNED = 'ASSIGNED',
  ACCEPTED = 'ACCEPTED',
  ARRIVED_AT_PICKUP = 'ARRIVED_AT_PICKUP',
  IN_TRANSIT = 'IN_TRANSIT',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED',
}

export const RideStatusSchema = z.nativeEnum(RideStatus);

export const CoordinateSchema = z.object({
  lat: z.number().min(-90.0).max(90.0),
  lng: z.number().min(-180.0).max(180.0),
});

export type Coordinate = z.infer<typeof CoordinateSchema>;

export const FareBreakdownSchema = z.object({
  baseFare: z.number().min(0),
  perKmRate: z.number().min(0),
  distanceKm: z.number().min(0),
  distanceFare: z.number().min(0),
  perMinRate: z.number().min(0),
  durationMin: z.number().min(0),
  timeFare: z.number().min(0),
  surgeMultiplier: z.number().min(1.0).max(5.0).default(1.0),
  totalFare: z.number().min(0),
  currency: z.string().length(3).default('USD'),
});

export type FareBreakdown = z.infer<typeof FareBreakdownSchema>;

export const CreateRideRequestSchema = z.object({
  riderId: z.string().uuid('Invalid rider UUID'),
  pickupAddress: z.string().min(3).max(500),
  pickupLocation: CoordinateSchema,
  dropoffAddress: z.string().min(3).max(500),
  dropoffLocation: CoordinateSchema,
  vehicleClass: VehicleClassSchema.default(VehicleClass.SEDAN),
});

export type CreateRideRequestDto = z.infer<typeof CreateRideRequestSchema>;

export const DriverInfoSchema = z.object({
  id: z.string().uuid(),
  name: z.string(),
  phone: z.string(),
  vehicleClass: VehicleClassSchema.optional(),
  vehicleNumber: z.string().optional(),
  vehiclePhoto: z.string().optional(),
});

export type DriverInfo = z.infer<typeof DriverInfoSchema>;

export const RideSchema = z.object({
  id: z.string().uuid(),
  riderId: z.string().uuid(),
  driverId: z.string().uuid().nullable().optional(),
  driverInfo: DriverInfoSchema.nullable().optional(),
  status: RideStatusSchema.default(RideStatus.REQUESTED),
  pickupAddress: z.string(),
  pickupLocation: CoordinateSchema,
  dropoffAddress: z.string(),
  dropoffLocation: CoordinateSchema,
  fareBreakdown: FareBreakdownSchema,
  vehicleClass: VehicleClassSchema.default(VehicleClass.SEDAN),
  surgeMultiplier: z.number().optional(),
  otp: z.string().length(4).optional(),
  createdAt: z.union([z.string(), z.date()]).optional(),
  acceptedAt: z.union([z.string(), z.date()]).nullable().optional(),
  arrivedAt: z.union([z.string(), z.date()]).nullable().optional(),
  startedAt: z.union([z.string(), z.date()]).nullable().optional(),
  completedAt: z.union([z.string(), z.date()]).nullable().optional(),
});

export type Ride = z.infer<typeof RideSchema>;

export const PricingEstimateSchema = z.object({
  distanceKm: z.number(),
  estimatedDurationMinutes: z.number(),
  vehicleClass: VehicleClassSchema,
  baseFare: z.number(),
  distanceFare: z.number(),
  timeFare: z.number(),
  surgeMultiplier: z.number().min(1.0).max(3.5),
  isSurgeActive: z.boolean(),
  surgeJustification: z.string(),
  finalFare: z.number(),
  currency: z.string().default('USD'),
});

export type PricingEstimate = z.infer<typeof PricingEstimateSchema>;

export const SafetyAlertSchema = z.object({
  id: z.string(),
  rideId: z.string(),
  driverId: z.string(),
  type: z.enum(['SAFETY_CORRIDOR_DEVIATION', 'SAFETY_UNSCHEDULED_STOP']),
  severity: z.enum(['MEDIUM', 'HIGH', 'CRITICAL']),
  details: z.object({
    deviationMeters: z.number().optional(),
    stoppedDurationSeconds: z.number().optional(),
    currentLocation: CoordinateSchema,
    speed: z.number(),
  }),
  timestamp: z.number(),
});

export type SafetyAlert = z.infer<typeof SafetyAlertSchema>;

export const SupportTicketSchema = z.object({
  id: z.string(),
  userId: z.string(),
  rideId: z.string().optional(),
  complaintText: z.string(),
  status: z.enum(['RESOLVED', 'REFUNDED', 'ESCALATED', 'REJECTED']),
  resolutionNotes: z.string(),
  refundIssued: z.number().min(0),
  auditLog: z.array(z.string()),
  createdAt: z.number(),
});

export type SupportTicket = z.infer<typeof SupportTicketSchema>;

export interface LiveDriverMarker {
  driverId: string;
  lat: number;
  lng: number;
  bearing: number;
  speed: number;
  status: 'ONLINE' | 'BUSY' | 'OFFLINE';
  vehicleClass: VehicleClass;
  rideId?: string;
  lastSeen: number;
}

export interface H3SurgeCell {
  h3Index: string;
  surgeMultiplier: number;
  demand: number;
  supply: number;
  weather: 'CLEAR' | 'RAIN' | 'SNOW' | 'STORM';
}


export const AuthRoleSchema = z.enum(['RIDER', 'DRIVER', 'ADMIN']);
export type AuthRole = z.infer<typeof AuthRoleSchema>;

export const AuthUserSchema = z.object({
  id: z.string().uuid(),
  name: z.string(),
  phone: z.string(),
  email: z.string().email().optional(),
  role: AuthRoleSchema,
  vehicleClass: z.enum(['BIKE', 'SEDAN', 'SUV']).optional(),
  vehicleNumber: z.string().optional(),
  vehiclePhoto: z.string().optional(),
  createdAt: z.number(),
});

export type AuthUser = z.infer<typeof AuthUserSchema>;

export const AuthResponseSchema = z.object({
  token: z.string(),
  user: AuthUserSchema,
});

export type AuthResponse = z.infer<typeof AuthResponseSchema>;

export const OtpRequestSchema = z.object({
  phone: z.string().trim().min(7, 'Phone number must be at least 7 digits').max(20),
  role: z.enum(['RIDER', 'DRIVER']).optional().default('RIDER'),
});

export type OtpRequestDto = z.infer<typeof OtpRequestSchema>;

export const OtpVerifySchema = z.object({
  phone: z.string().trim().min(7, 'Phone number must be at least 7 digits').max(20),
  otp: z.string().trim().regex(/^\d{6}$/, 'OTP must be a 6-digit code'),
  role: z.enum(['RIDER', 'DRIVER']).optional().default('RIDER'),
  name: z.string().trim().min(2, 'Name must be at least 2 characters').max(100).optional(),
});

export type OtpVerifyDto = z.infer<typeof OtpVerifySchema>;

export interface OtpRequestResponse {
  ok: true;
  phone: string;
  role: 'RIDER' | 'DRIVER';
  expiresInSeconds: number;
  isNewUser: boolean;
  devOtp?: string;
}

export const RegisterRiderSchema = z.object({
  name: z.string().trim().min(2, 'Name must be at least 2 characters').max(100),
  phone: z.string().trim().min(7, 'Phone number must be at least 7 digits').max(20),
  email: z.string().trim().email('Please enter a valid email address').optional(),
  password: z.string().min(6, 'Password must be at least 6 characters').max(128).optional(),
});

export type RegisterRiderDto = z.infer<typeof RegisterRiderSchema>;

export const LoginSchema = z.object({
  email: z.string().trim().email('Please enter a valid email address'),
  password: z.string().min(1, 'Password is required'),
});

export type LoginDto = z.infer<typeof LoginSchema>;
