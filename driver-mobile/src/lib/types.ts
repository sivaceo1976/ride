export type AuthRole = 'RIDER' | 'DRIVER' | 'ADMIN';
export type VehicleClass = 'BIKE' | 'SEDAN' | 'SUV';

export interface Coordinate {
  lat: number;
  lng: number;
}

export interface AuthUser {
  id: string;
  name: string;
  phone: string;
  email?: string;
  role: AuthRole;
  vehicleClass?: VehicleClass;
  vehicleNumber?: string;
  vehiclePhoto?: string;
  createdAt: number;
}

export interface AuthResponse {
  token: string;
  user: AuthUser;
}

export interface OtpRequestResponse {
  ok: true;
  phone: string;
  role: 'RIDER' | 'DRIVER';
  expiresInSeconds: number;
  isNewUser: boolean;
  devOtp?: string;
}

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
}
