import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import OtpCodeBoxes from '../components/OtpCodeBoxes';
import { useAuth } from '../src/context/AuthContext';
import { ApiError, driverApi } from '../src/lib/api';
import {
  getPendingDriverRegistration,
  setPendingDriverRegistration,
} from '../src/lib/pendingRegistration';
import { NV_COLORS } from '../src/lib/theme';

export default function DriverOtpScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { setAuth } = useAuth();
  const params = useLocalSearchParams<{
    phone?: string;
    devOtp?: string;
    mode?: string;
  }>();

  const pendingReg = getPendingDriverRegistration();
  const phone =
    (typeof params.phone === 'string' && params.phone) || pendingReg?.phone || '';

  const [otp, setOtp] = useState('');
  const [devOtpHint, setDevOtpHint] = useState<string | null>(
    typeof params.devOtp === 'string' && params.devOtp ? params.devOtp : null
  );
  const [countdown, setCountdown] = useState(30);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (countdown <= 0) return;
    const timer = setInterval(() => {
      setCountdown((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [countdown]);

  const handleResend = async () => {
    if (!phone || countdown > 0) return;
    setError(null);
    setLoading(true);
    try {
      const res = await driverApi.requestOtp(phone);
      setDevOtpHint(res.devOtp ?? null);
      setCountdown(30);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Unable to resend OTP.');
    } finally {
      setLoading(false);
    }
  };

  const handleVerify = async () => {
    setError(null);
    const cleanOtp = otp.replace(/\D/g, '');
    if (cleanOtp.length !== 6) {
      setError('Please enter all 6 digits of the OTP.');
      return;
    }

    setLoading(true);
    try {
      const reg = getPendingDriverRegistration();
      const res = await driverApi.verifyOtp({
        phone,
        otp: cleanOtp,
        ...(reg
          ? {
              name: reg.name,
              vehicleClass: reg.vehicleClass,
              vehicleNumber: reg.vehicleNumber,
              vehiclePhoto: reg.vehiclePhoto,
            }
          : {}),
      });
      if (res.user.role !== 'DRIVER') {
        setError(`This account has role ${res.user.role}. Please use the Rider app.`);
        return;
      }
      setPendingDriverRegistration(null);
      await setAuth(res.token, res.user);
      router.replace('/');
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'OTP verification failed.');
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
          {/* Top Navigation */}
          <View style={styles.topNav}>
            <Pressable style={styles.backBtn} onPress={() => router.back()}>
              <Text style={styles.backArrow}>←</Text>
            </Pressable>
            <View style={styles.smsPill}>
              <Text style={styles.smsPillText}>SMS SENT</Text>
            </View>
          </View>

          <View style={styles.mainBody}>
            <View style={styles.titleBlock}>
              <Text style={styles.title}>Verify Driver Number</Text>
              <Text style={styles.subtitle}>
                Enter the 6-digit code sent to{' '}
                <Text style={styles.phoneHighlight}>{phone || '+91 ••••• •••••'}</Text>
              </Text>
            </View>

            <View style={styles.card}>
              {error ? <Text style={styles.errorBanner}>{error}</Text> : null}

              <Text style={styles.label}>6-Digit OTP Code</Text>
              <OtpCodeBoxes value={otp} onChange={setOtp} accentColor={NV_COLORS.tangerine} />

              {devOtpHint ? (
                <Pressable style={styles.devBanner} onPress={() => setOtp(devOtpHint)}>
                  <Text style={styles.devBannerText}>
                    Dev OTP: {devOtpHint} (tap to autofill, or use 123456)
                  </Text>
                </Pressable>
              ) : null}

              <View style={styles.resendRow}>
                <Text style={styles.resendHint}>Resend code in</Text>
                <Pressable disabled={countdown > 0 || loading} onPress={handleResend}>
                  <View style={styles.timerChip}>
                    <Text style={[styles.timerText, countdown === 0 && styles.timerReady]}>
                      {countdown > 0
                        ? `00:${String(countdown).padStart(2, '0')}`
                        : 'Resend OTP'}
                    </Text>
                  </View>
                </Pressable>
              </View>
            </View>
          </View>

          <View style={styles.footer}>
            <Pressable
              style={[styles.primaryBtn, loading && styles.btnDisabled]}
              disabled={loading}
              onPress={handleVerify}
            >
              {loading ? (
                <ActivityIndicator color={NV_COLORS.white} />
              ) : (
                <Text style={styles.primaryBtnText}>Verify &amp; Go to Dashboard ✓</Text>
              )}
            </Pressable>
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
  topNav: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  backBtn: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: NV_COLORS.surfaceCard,
    borderWidth: 1,
    borderColor: NV_COLORS.outlineVariant,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backArrow: { color: NV_COLORS.white, fontSize: 18, fontWeight: '700' },
  smsPill: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
    backgroundColor: NV_COLORS.primaryContainer,
    borderWidth: 1,
    borderColor: NV_COLORS.tangerine,
  },
  smsPillText: {
    color: NV_COLORS.tangerine,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.6,
  },
  mainBody: { gap: 20, flex: 1, justifyContent: 'center' },
  titleBlock: { gap: 8 },
  title: { color: NV_COLORS.white, fontSize: 28, fontWeight: '700' },
  subtitle: { color: NV_COLORS.textMuted, fontSize: 14, lineHeight: 20 },
  phoneHighlight: { color: NV_COLORS.white, fontWeight: '700' },
  card: {
    backgroundColor: NV_COLORS.surfaceCard,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: NV_COLORS.outlineVariant,
    padding: 20,
    gap: 16,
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
  devBanner: {
    backgroundColor: NV_COLORS.primaryContainer,
    borderWidth: 1,
    borderColor: NV_COLORS.tangerine,
    borderRadius: 12,
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  devBannerText: {
    color: NV_COLORS.onPrimaryContainer,
    fontSize: 12,
    fontWeight: '600',
    textAlign: 'center',
  },
  resendRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: NV_COLORS.outlineVariant,
  },
  resendHint: { color: NV_COLORS.textMuted, fontSize: 14 },
  timerChip: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: NV_COLORS.surfaceHigh,
  },
  timerText: { color: NV_COLORS.tangerine, fontSize: 14, fontWeight: '700' },
  timerReady: { color: NV_COLORS.white },
  footer: { paddingBottom: 8 },
  primaryBtn: {
    minHeight: 54,
    borderRadius: 16,
    backgroundColor: NV_COLORS.tangerine,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: NV_COLORS.tangerine,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.45,
    shadowRadius: 14,
    elevation: 8,
  },
  btnDisabled: { opacity: 0.6 },
  primaryBtnText: { color: NV_COLORS.white, fontSize: 16, fontWeight: '700' },
});
