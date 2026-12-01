export const API_BASE_URL =
  process.env.EXPO_PUBLIC_API_URL || 'http://192.168.1.36:4000';

export const WS_BASE_URL =
  process.env.EXPO_PUBLIC_WS_URL || 'ws://192.168.1.36:4000';

export const MARANDAHALLI_CENTER = {
  latitude: 12.3712,
  longitude: 78.0067,
  latitudeDelta: 0.04,
  longitudeDelta: 0.04,
};

export const CORRIDOR_PRESETS = [
  {
    name: 'Marandahalli Bus Stand',
    address: 'Marandahalli Bus Stand, Dharmapuri',
    location: { lat: 12.3712, lng: 78.0067 },
  },
  {
    name: 'Palacode Town',
    address: 'Palacode Bus Stand, Dharmapuri',
    location: { lat: 12.2965, lng: 78.0837 },
  },
  {
    name: 'Dharmapuri Town',
    address: 'Dharmapuri Town Bus Stand',
    location: { lat: 12.1211, lng: 78.1582 },
  },
];
