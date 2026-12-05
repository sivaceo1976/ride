import React, { useState } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Link, useRouter } from 'expo-router';
import { ApiError, driverApi } from '../src/lib/api';
import { setPendingDriverRegistration } from '../src/lib/pendingRegistration';
import { formatIndianPhoneInput, NV_COLORS } from '../src/lib/theme';

export default function DriverLoginScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const [phoneInput, setPhoneInput] = useState('');
  const [focused, setFocused] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSendOtp = async () => {
    setError(null);
    const digits = phoneInput.replace(/\D/g, '');
    if (digits.length < 10) {
      setError('Enter a valid 10-digit mobile number.');
      return;
    }

    setLoading(true);
    try {
      setPendingDriverRegistration(null);
      const normalized = formatIndianPhoneInput(phoneInput);
      const res = await driverApi.requestOtp(normalized);
      router.push({
        pathname: '/otp',
        params: {
          phone: res.phone,
          devOtp: res.devOtp || '',
          mode: 'login',
        },
      });
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Unable to send OTP.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.root}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.flex}
      >
        <ScrollView
          contentContainerStyle={[
            styles.scrollContent,
            {
              paddingTop: Math.max(insets.top, 16) + 8,
              paddingBottom: Math.max(insets.bottom, 16) + 8,
            },
          ]}
          keyboardShouldPersistTaps="handled"
        >
          {/* Header */}
          <View style={styles.header}>
            <View style={styles.brandRow}>
              <View style={styles.logoBox}>
                <Text style={styles.logoIcon}>🚕</Text>
              </View>
              <View style={styles.partnerPill}>
                <Text style={styles.partnerPillText}>✓ PARTNER APP</Text>
              </View>
            </View>

            <Text style={styles.title}>Veloce Driver Partner</Text>
            <Text style={styles.subtitle}>
              Sign in with your registered mobile number to go online and accept rides.
            </Text>
          </View>

          {/* Main Login Card */}
          <View style={styles.mainBody}>
            <View style={styles.card}>
              {error ? <Text style={styles.errorBanner}>{error}</Text> : null}

              <Text style={styles.label}>Phone Number</Text>
              <View style={[styles.phoneBox, focused && styles.phoneBoxFocused]}>
                <View style={styles.prefixBlock}>
                  <Text style={styles.countryTag}>IN</Text>
                  <Text style={styles.prefixNum}>+91</Text>
                </View>
                <TextInput
                  style={styles.phoneInput}
                  keyboardType="phone-pad"
                  maxLength={14}
                  placeholder="98765 43210"
                  placeholderTextColor={NV_COLORS.textDim}
                  value={phoneInput}
                  onFocus={() => setFocused(true)}
                  onBlur={() => setFocused(false)}
                  onChangeText={setPhoneInput}
                />
              </View>
              <Text style={styles.hint}>We will send a 6-digit verification code via SMS</Text>

              <Pressable
                style={[styles.primaryBtn, loading && styles.btnDisabled]}
                disabled={loading}
                onPress={handleSendOtp}
              >
                {loading ? (
                  <ActivityIndicator color={NV_COLORS.white} />
                ) : (
                  <Text style={styles.primaryBtnText}>Send OTP →</Text>
                )}
              </Pressable>
            </View>

            <View style={styles.safetyCard}>
              <Text style={styles.safetyIcon}>☀</Text>
              <Text style={styles.safetyText}>
                High-contrast night-vision cockpit stays legible in bright sun and night driving.
              </Text>
            </View>
          </View>

          {/* Footer Registration CTA */}
          <View style={styles.footer}>
            <Link href="/register" asChild>
              <Pressable style={styles.registerBtn}>
                <Text style={styles.registerBtnText}>New Driver? Register Vehicle</Text>
              </Pressable>
            </Link>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: NV_COLORS.surface },
  flex: { flex: 1 },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    gap: 20,
  },
  header: { gap: 10, marginTop: 8 },
  brandRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  logoBox: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: NV_COLORS.primaryContainer,
    borderWidth: 1,
    borderColor: NV_COLORS.tangerine,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoIcon: { fontSize: 22 },
  partnerPill: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    backgroundColor: NV_COLORS.surfaceHigh,
    borderWidth: 1,
    borderColor: NV_COLORS.tangerine,
  },
  partnerPillText: {
    color: NV_COLORS.tangerine,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  title: {
    color: NV_COLORS.white,
    fontSize: 30,
    fontWeight: '700',
    lineHeight: 36,
    marginTop: 4,
  },
  subtitle: {
    color: NV_COLORS.textMuted,
    fontSize: 14,
    lineHeight: 20,
  },
  mainBody: { gap: 14 },
  card: {
    backgroundColor: NV_COLORS.surfaceCard,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: NV_COLORS.outlineVariant,
    padding: 20,
    gap: 12,
  },
  errorBanner: {
    backgroundColor: 'rgba(255, 42, 75, 0.14)',
    borderWidth: 1,
    borderColor: NV_COLORS.operaRed,
    color: '#FFC2CC',
    padding: 12,
    borderRadius: 12,
    fontSize: 13,
    fontWeight: '600',
  },
  label: { color: NV_COLORS.white, fontSize: 13, fontWeight: '600' },
  phoneBox: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 56,
    borderRadius: 14,
    backgroundColor: NV_COLORS.surfaceLow,
    borderWidth: 1.5,
    borderColor: NV_COLORS.outlineVariant,
    paddingHorizontal: 14,
    gap: 10,
  },
  phoneBoxFocused: { borderColor: NV_COLORS.white },
  prefixBlock: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingRight: 10,
    borderRightWidth: 1,
    borderRightColor: NV_COLORS.outlineVariant,
  },
  countryTag: { color: NV_COLORS.tangerine, fontSize: 13, fontWeight: '700' },
  prefixNum: { color: NV_COLORS.white, fontSize: 15, fontWeight: '700' },
  phoneInput: {
    flex: 1,
    color: NV_COLORS.white,
    fontSize: 18,
    fontWeight: '700',
  },
  hint: { color: NV_COLORS.textMuted, fontSize: 12 },
  primaryBtn: {
    minHeight: 54,
    borderRadius: 16,
    backgroundColor: NV_COLORS.tangerine,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 6,
    shadowColor: NV_COLORS.tangerine,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.45,
    shadowRadius: 14,
    elevation: 8,
  },
  btnDisabled: { opacity: 0.6 },
  primaryBtnText: { color: NV_COLORS.white, fontSize: 16, fontWeight: '700' },
  safetyCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 14,
    borderRadius: 14,
    backgroundColor: NV_COLORS.surfaceLow,
    borderWidth: 1,
    borderColor: NV_COLORS.outlineVariant,
  },
  safetyIcon: { color: NV_COLORS.tangerine, fontSize: 18 },
  safetyText: { flex: 1, color: NV_COLORS.textMuted, fontSize: 13, lineHeight: 18 },
  footer: { paddingBottom: 8 },
  registerBtn: {
    minHeight: 52,
    borderRadius: 16,
    backgroundColor: NV_COLORS.surfaceCard,
    borderWidth: 1,
    borderColor: NV_COLORS.white,
    justifyContent: 'center',
    alignItems: 'center',
  },
  registerBtnText: { color: NV_COLORS.white, fontSize: 15, fontWeight: '700' },
});
