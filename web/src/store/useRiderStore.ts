import { create } from 'zustand';
import {
  Coordinate,
  LiveDriverMarker,
  PricingEstimate,
  Ride,
  RideStatus,
  SafetyAlert,
  VehicleClass,
} from '@/lib/schemas';
import { BAY_AREA_PLACES } from '@/lib/places';
import { WsConnectionStatus } from '@/lib/ws-client';

interface RouteInfoState {
  coordinates: Coordinate[];
  distanceKm: number;
  durationMinutes: number;
}

interface RiderStoreState {
  riderId: string;
  pickupAddress: string;
  pickupLocation: Coordinate;
  dropoffAddress: string;
  dropoffLocation: Coordinate;
  vehicleClass: VehicleClass;
  weather: 'CLEAR' | 'RAIN' | 'SNOW' | 'STORM';

  wsStatus: WsConnectionStatus;
  nearbyDrivers: Record<string, LiveDriverMarker>;
  fareEstimate: PricingEstimate | null;
  routeInfo: RouteInfoState | null;

  activeRide: Ride | null;
  assignedDriverLocation: (Coordinate & { bearing: number; speed: number }) | null;
  safetyAlerts: SafetyAlert[];

  setPickup: (address: string, location: Coordinate) => void;
  setRiderId: (riderId: string) => void;
  setDropoff: (address: string, location: Coordinate) => void;
  swapLocations: () => void;
  setVehicleClass: (vehicleClass: VehicleClass) => void;
  setWeather: (weather: 'CLEAR' | 'RAIN' | 'SNOW' | 'STORM') => void;
  setWsStatus: (status: WsConnectionStatus) => void;
  setFareEstimate: (estimate: PricingEstimate | null) => void;
  setRouteInfo: (routeInfo: RouteInfoState | null) => void;

  upsertNearbyDriver: (driver: LiveDriverMarker) => void;
  seedNearbyDrivers: (drivers: LiveDriverMarker[]) => void;

  setActiveRide: (ride: Ride | null) => void;
  updateRideStatus: (status: RideStatus, driverId?: string) => void;
  updateAssignedDriverTelemetry: (data: {
    lat: number;
    lng: number;
    bearing: number;
    speed: number;
  }) => void;
  addSafetyAlert: (alert: SafetyAlert) => void;
  resetTrip: () => void;
}

export const DEFAULT_RIDER_ID = 'a0000000-0000-4000-8000-000000000001';
const STATIC_INITIAL_LAST_SEEN = Date.parse('2026-11-28T15:55:00.000Z');

const initialNearbyDrivers: Record<string, LiveDriverMarker> = {
  'b0000000-0000-4000-8000-000000000001': {
    driverId: 'b0000000-0000-4000-8000-000000000001',
    lat: 37.7918,
    lng: -122.3982,
    bearing: 45,
    speed: 28,
    status: 'ONLINE',
    vehicleClass: VehicleClass.SEDAN,
    lastSeen: STATIC_INITIAL_LAST_SEEN,
  },
  'b0000000-0000-4000-8000-000000000002': {
    driverId: 'b0000000-0000-4000-8000-000000000002',
    lat: 37.7852,
    lng: -122.4041,
    bearing: 130,
    speed: 22,
    status: 'ONLINE',
    vehicleClass: VehicleClass.SUV,
    lastSeen: STATIC_INITIAL_LAST_SEEN,
  },
  'b0000000-0000-4000-8000-000000000003': {
    driverId: 'b0000000-0000-4000-8000-000000000003',
    lat: 37.7895,
    lng: -122.3910,
    bearing: 310,
    speed: 19,
    status: 'ONLINE',
    vehicleClass: VehicleClass.BIKE,
    lastSeen: STATIC_INITIAL_LAST_SEEN,
  },
};

export const useRiderStore = create<RiderStoreState>((set) => ({
  riderId: DEFAULT_RIDER_ID,
  pickupAddress: BAY_AREA_PLACES[0].address,
  pickupLocation: BAY_AREA_PLACES[0].location,
  dropoffAddress: BAY_AREA_PLACES[3].address,
  dropoffLocation: BAY_AREA_PLACES[3].location,
  vehicleClass: VehicleClass.SEDAN,
  weather: 'CLEAR',

  wsStatus: 'DISCONNECTED',
  nearbyDrivers: initialNearbyDrivers,
  fareEstimate: null,
  routeInfo: null,

  activeRide: null,
  assignedDriverLocation: null,
  safetyAlerts: [],

  setPickup: (address, location) => set({ pickupAddress: address, pickupLocation: location }),
  setRiderId: (riderId) => set({ riderId }),
  setDropoff: (address, location) => set({ dropoffAddress: address, dropoffLocation: location }),
  swapLocations: () =>
    set((state) => ({
      pickupAddress: state.dropoffAddress,
      pickupLocation: state.dropoffLocation,
      dropoffAddress: state.pickupAddress,
      dropoffLocation: state.pickupLocation,
    })),
  setVehicleClass: (vehicleClass) => set({ vehicleClass }),
  setWeather: (weather) => set({ weather }),
  setWsStatus: (wsStatus) => set({ wsStatus }),
  setFareEstimate: (fareEstimate) => set({ fareEstimate }),
  setRouteInfo: (routeInfo) => set({ routeInfo }),

  upsertNearbyDriver: (driver) =>
    set((state) => ({
      nearbyDrivers: {
        ...state.nearbyDrivers,
        [driver.driverId]: driver,
      },
    })),

  seedNearbyDrivers: (drivers) =>
    set(() => {
      const next: Record<string, LiveDriverMarker> = {};
      for (const d of drivers) {
        next[d.driverId] = d;
      }
      return { nearbyDrivers: next };
    }),

  setActiveRide: (activeRide) => set({ activeRide }),

  updateRideStatus: (status, driverId) =>
    set((state) => {
      if (!state.activeRide) return state;
      return {
        activeRide: {
          ...state.activeRide,
          status,
          ...(driverId ? { driverId } : {}),
        },
      };
    }),

  updateAssignedDriverTelemetry: (data) => set({ assignedDriverLocation: data }),

  addSafetyAlert: (alert) =>
    set((state) => ({
      safetyAlerts: [alert, ...state.safetyAlerts.filter((a) => a.id !== alert.id)].slice(0, 10),
    })),

  resetTrip: () =>
    set({
      activeRide: null,
      assignedDriverLocation: null,
      safetyAlerts: [],
    }),
}));
