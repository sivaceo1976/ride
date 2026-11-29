import { latLngToCell, cellToBoundary, gridDisk } from 'h3-js';
import { Coordinate } from './schemas';

const EARTH_RADIUS_KM = 6371;

export function haversineDistanceKm(a: Coordinate, b: Coordinate): number {
  const toRad = (d: number) => (d * Math.PI) / 180;
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const lat1 = toRad(a.lat);
  const lat2 = toRad(b.lat);

  const sinDLat = Math.sin(dLat / 2);
  const sinDLng = Math.sin(dLng / 2);
  const h = sinDLat * sinDLat + Math.cos(lat1) * Math.cos(lat2) * sinDLng * sinDLng;
  return 2 * EARTH_RADIUS_KM * Math.atan2(Math.sqrt(h), Math.sqrt(1 - h));
}

export function computeBearing(from: Coordinate, to: Coordinate): number {
  const toRad = (d: number) => (d * Math.PI) / 180;
  const toDeg = (r: number) => (r * 180) / Math.PI;
  const lat1 = toRad(from.lat);
  const lat2 = toRad(to.lat);
  const dLng = toRad(to.lng - from.lng);

  const y = Math.sin(dLng) * Math.cos(lat2);
  const x = Math.cos(lat1) * Math.sin(lat2) - Math.sin(lat1) * Math.cos(lat2) * Math.cos(dLng);
  return (toDeg(Math.atan2(y, x)) + 360) % 360;
}

export function getH3Cell(lat: number, lng: number, resolution = 8): string {
  return latLngToCell(lat, lng, resolution);
}

export function getH3HexBoundary(h3Index: string): Coordinate[] {
  const boundary = cellToBoundary(h3Index);
  return boundary.map(([lat, lng]) => ({ lat, lng }));
}

export function getH3KRing(h3Index: string, k = 1): string[] {
  return gridDisk(h3Index, k);
}

export interface OsrmRouteResult {
  coordinates: Coordinate[];
  distanceKm: number;
  durationMinutes: number;
}

interface OsrmApiResponse {
  code?: string;
  routes?: Array<{
    distance: number;
    duration: number;
    geometry?: {
      type?: string;
      coordinates?: Array<[number, number]>;
    };
  }>;
}

/**
 * Fetches real road driving geometry, distance (km), and duration (min) from OSRM.
 */
export async function fetchOsrmRoute(
  pickup: Coordinate,
  dropoff: Coordinate,
  signal?: AbortSignal
): Promise<OsrmRouteResult | null> {
  if (
    Math.abs(pickup.lat - dropoff.lat) < 1e-6 &&
    Math.abs(pickup.lng - dropoff.lng) < 1e-6
  ) {
    return null;
  }

  const url = `https://router.project-osrm.org/route/v1/driving/${pickup.lng},${pickup.lat};${dropoff.lng},${dropoff.lat}?overview=full&geometries=geojson`;
  const res = await fetch(url, { signal });
  if (!res.ok) {
    throw new Error(`OSRM routing failed with status ${res.status}`);
  }

  const data = (await res.json()) as OsrmApiResponse;
  const route = data.routes?.[0];
  const rawCoords = route?.geometry?.coordinates;
  if (data.code !== 'Ok' || !route || !rawCoords || rawCoords.length < 2) {
    return null;
  }

  const coordinates: Coordinate[] = rawCoords.map(([lng, lat]) => ({ lat, lng }));
  const distanceKm = Math.round((route.distance / 1000) * 100) / 100;
  const durationMinutes = Math.max(1, Math.round(route.duration / 60));

  return {
    coordinates,
    distanceKm,
    durationMinutes,
  };
}
