import { z } from 'zod';

export type VehicleClass = 'BIKE' | 'SEDAN' | 'SUV';
export type AuthRole = 'RIDER' | 'DRIVER' | 'ADMIN';

export const CoordinateSchema = z.object({
  lat: z.number(),
  lng: z.number(),
});

export type Coordinate = z.infer<typeof CoordinateSchema>;

export const AuthUserSchema = z.object({
  id: z.string().uuid(),
  name: z.string(),
  phone: z.string(),
  email: z.string().email(),
  role: z.enum(['RIDER', 'DRIVER', 'ADMIN']),
  vehicleClass: z.enum(['BIKE', 'SEDAN', 'SUV']).optional(),
  vehicleNumber: z.string().optional(),
  createdAt: z.number(),
});

export type AuthUser = z.infer<typeof AuthUserSchema>;

export const AuthResponseSchema = z.object({
  token: z.string(),
  user: AuthUserSchema,
});

export type AuthResponse = z.infer<typeof AuthResponseSchema>;

export const RegisterDriverSchema = z.object({
  name: z.string().trim().min(2, 'Full name must be at least 2 characters').max(100),
  phone: z.string().trim().min(7, 'Phone number must be at least 7 digits').max(20),
  email: z.string().trim().email('Please enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters').max(128),
  vehicleClass: z.enum(['BIKE', 'SEDAN', 'SUV']),
  vehicleNumber: z.string().trim().min(2, 'Vehicle plate number is required').max(30),
});

export type RegisterDriverDto = z.infer<typeof RegisterDriverSchema>;

export const LoginSchema = z.object({
  email: z.string().trim().email('Please enter a valid email address'),
  password: z.string().min(1, 'Password is required'),
});

export type LoginDto = z.infer<typeof LoginSchema>;

export interface RideOffer {
  type: 'RIDE_OFFER';
  rideId: string;
  driverId: string;
  pickupLocation: Coordinate;
  pickupAddress: string;
  dropoffLocation: Coordinate;
  dropoffAddress: string;
  estimatedFare: number;
  estimatedDistanceKm: number;
  estimatedDurationMin: number;
  surgeMultiplier?: number;
  timeoutSec: number;
  expiresAt: number;
}

export interface ActiveRide {
  id: string;
  riderId: string;
  driverId?: string | null;
  status:
    | 'REQUESTED'
    | 'SEARCHING_DRIVER'
    | 'ASSIGNED'
    | 'ACCEPTED'
    | 'ARRIVED_AT_PICKUP'
    | 'IN_TRANSIT'
    | 'COMPLETED'
    | 'CANCELLED';
  pickupAddress: string;
  pickupLocation: Coordinate;
  dropoffAddress: string;
  dropoffLocation: Coordinate;
  fareBreakdown: {
    totalFare: number;
    surgeMultiplier: number;
    currency: string;
  };
  estimatedDistanceKm: number;
  estimatedDurationMin: number;
  otp?: string;
}
