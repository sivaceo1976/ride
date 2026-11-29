import { Coordinate } from './schemas';

export interface PlaceSuggestion {
  id: string;
  name: string;
  address: string;
  location: Coordinate;
}

export const BAY_AREA_PLACES: PlaceSuggestion[] = [
  {
    id: 'sf-ferry',
    name: 'Ferry Building Marketplace',
    address: '1 Ferry Building, San Francisco, CA 94111',
    location: { lat: 37.7955, lng: -122.3937 },
  },
  {
    id: 'sf-market',
    name: '100 Market Street',
    address: '100 Market St, San Francisco, CA 94105',
    location: { lat: 37.7936, lng: -122.3958 },
  },
  {
    id: 'sf-union-sq',
    name: 'Union Square',
    address: '333 Post St, San Francisco, CA 94108',
    location: { lat: 37.7880, lng: -122.4075 },
  },
  {
    id: 'sf-caltrain',
    name: 'San Francisco Caltrain Station',
    address: '700 4th St, San Francisco, CA 94107',
    location: { lat: 37.7765, lng: -122.3943 },
  },
  {
    id: 'sf-civic',
    name: 'Civic Center Plaza',
    address: '335 McAllister St, San Francisco, CA 94102',
    location: { lat: 37.7793, lng: -122.4192 },
  },
  {
    id: 'sf-pier39',
    name: 'Pier 39 / Fisherman’s Wharf',
    address: 'Beach St & The Embarcadero, San Francisco, CA 94133',
    location: { lat: 37.8087, lng: -122.4098 },
  },
  {
    id: 'sf-mission',
    name: 'Mission Dolores Park',
    address: 'Dolores St & 19th St, San Francisco, CA 94114',
    location: { lat: 37.7596, lng: -122.4269 },
  },
  {
    id: 'sf-chase',
    name: 'Chase Center',
    address: '1 Warriors Way, San Francisco, CA 94158',
    location: { lat: 37.7680, lng: -122.3877 },
  },
  {
    id: 'sf-oracle',
    name: 'Oracle Park',
    address: '24 Willie Mays Plaza, San Francisco, CA 94107',
    location: { lat: 37.7786, lng: -122.3893 },
  },
  {
    id: 'sf-ggp',
    name: 'Golden Gate Park (Conservatory)',
    address: '100 John F Kennedy Dr, San Francisco, CA 94118',
    location: { lat: 37.7726, lng: -122.4602 },
  },
];

export const NOMINATIM_USER_AGENT = 'RideHailingWeb/1.0 (https://github.com/ridehailing-web)';

interface NominatimReverseResponse {
  display_name?: string;
  error?: string;
}

/**
 * Reverse geocodes a coordinate to a human-readable address using OpenStreetMap Nominatim.
 */
export async function reverseGeocodeNominatim(
  coord: Coordinate,
  signal?: AbortSignal
): Promise<string> {
  const url = `https://nominatim.openstreetmap.org/reverse?format=json&lat=${encodeURIComponent(
    String(coord.lat)
  )}&lon=${encodeURIComponent(String(coord.lng))}`;

  const res = await fetch(url, {
    signal,
    headers: {
      'User-Agent': NOMINATIM_USER_AGENT,
      Accept: 'application/json',
    },
  });

  if (!res.ok) {
    throw new Error(`Nominatim reverse geocoding failed (${res.status})`);
  }

  const data = (await res.json()) as NominatimReverseResponse;
  if (data.display_name && data.display_name.trim().length > 0) {
    return data.display_name;
  }

  return `${coord.lat.toFixed(5)}, ${coord.lng.toFixed(5)}`;
}

export function searchPlaces(query: string): PlaceSuggestion[] {
  const q = query.trim().toLowerCase();
  if (!q) return BAY_AREA_PLACES;
  return BAY_AREA_PLACES.filter(
    (p) => p.name.toLowerCase().includes(q) || p.address.toLowerCase().includes(q)
  );
}
