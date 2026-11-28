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
