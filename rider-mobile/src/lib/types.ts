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
  email: string;
  role: AuthRole;
  createdAt: number;
}

export interface AuthResponse {
  token: string;
  user: AuthUser;
}

export interface NearbyDriver {
  driverId: string;
  lat: number;
  lng: number;
  bearing: number;
  speed: number;
  status: 'ONLINE' | 'BUSY' | 'OFFLINE';
  vehicleClass: VehicleClass;
  lastSeen: number;
}

export interface PricingEstimate {
  distanceKm: number;
  estimatedDurationMinutes: number;
  vehicleClass: VehicleClass;
  baseFare: number;
  distanceFare: number;
  timeFare: number;
  surgeMultiplier: number;
  isSurgeActive: boolean;
  surgeJustification: string;
  finalFare: number;
  currency: string;
}

export type RideStatus =
  | 'REQUESTED'
  | 'SEARCHING_DRIVER'
  | 'ASSIGNED'
  | 'ACCEPTED'
  | 'ARRIVED_AT_PICKUP'
  | 'IN_TRANSIT'
  | 'COMPLETED'
  | 'CANCELLED';

export interface Ride {
  id: string;
  riderId: string;
  driverId?: string | null;
  status: RideStatus;
  pickupAddress: string;
  pickupLocation: Coordinate;
  dropoffAddress: string;
  dropoffLocation: Coordinate;
  fareBreakdown: {
    baseFare: number;
    distanceFare: number;
    timeFare: number;
    surgeMultiplier: number;
    totalFare: number;
    currency: string;
  };
  vehicleClass?: VehicleClass;
  otp?: string;
}
