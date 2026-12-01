export const API_BASE_URL =
  process.env.EXPO_PUBLIC_API_URL || 'http://192.168.1.36:4000';

export const WS_BASE_URL =
  process.env.EXPO_PUBLIC_WS_URL || 'ws://192.168.1.36:4000';

export const CORRIDOR_HUBS = [
  { name: 'Marandahalli', lat: 12.3712, lng: 78.0067 },
  { name: 'Palacode', lat: 12.2965, lng: 78.0837 },
  { name: 'Dharmapuri', lat: 12.1211, lng: 78.1582 },
];
