export const NV_COLORS = {
  tangerine: '#FF6B00',
  operaRed: '#FF2A4B',
  primary: '#FF6B00',
  onPrimary: '#0D1017',
  primaryContainer: '#3A1800',
  onPrimaryContainer: '#FFDCC7',
  surface: '#07090D',
  surfaceLow: '#0A0D13',
  surfaceCard: '#0D1017',
  surfaceHigh: '#161B26',
  surfaceHighest: '#222938',
  white: '#FFFFFF',
  textMuted: '#CBD5E1',
  textDim: '#94A3B8',
  outlineVariant: '#334155',
  info: '#3B82F6',
  warning: '#F59E0B',
  success: '#10B981',
} as const;

export function formatIndianPhoneInput(raw: string): string {
  const trimmed = raw.trim();
  if (trimmed.startsWith('+')) return trimmed;
  const digits = trimmed.replace(/\D/g, '');
  if (digits.length === 10) return `+91${digits}`;
  if (digits.length === 12 && digits.startsWith('91')) return `+${digits}`;
  return `+91${digits}`;
}

export function formatInrFare(fareValue: number): string {
  const inr = Math.max(25, Math.round(fareValue * 20));
  return `₹${inr.toLocaleString('en-IN')}`;
}
