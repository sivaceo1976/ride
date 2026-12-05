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
import { ApiError, riderApi } from '../src/lib/api';
import { NV_COLORS } from '../src/lib/theme';

export default function RiderOtpScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { setAuth } = useAuth();
  const params = useLocalSearchParams<{
    phone?: string;
    name?: string;
    devOtp?: string;
    mode?: string;
  }>();

  const phone = typeof params.phone === 'string' ? params.phone : '';
  const name = typeof params.name === 'string' && params.name.trim() ? params.name.trim() : undefined;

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
      const res = await riderApi.requestOtp(phone);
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
      const res = await riderApi.verifyOtp({
        phone,
        otp: cleanOtp,
        ...(name ? { name } : {}),
      });
      if (res.user.role !== 'RIDER') {
        setError(`This account has role ${res.user.role}. Please use the Driver app.`);
        return;
      }
      await setAuth(res.token, res.user);
      router.replace('/');
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Invalid or expired OTP.');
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
          {/* Top Back Nav */}
          <View style={styles.topNav}>
            <Pressable style={styles.backBtn} onPress={() => router.back()}>
              <Text style={styles.backArrow}>←</Text>
            </Pressable>
            <Text style={styles.stepText}>Step 2 of 2</Text>
          </View>

          <View style={styles.mainBody}>
            {/* Title & Phone */}
            <View style={styles.titleBlock}>
              <Text style={styles.title}>Verify your number</Text>
              <View style={styles.phoneSubtitleRow}>
                <Text style={styles.subtitle}>Enter 6-digit OTP sent to </Text>
                <Text style={styles.phoneHighlight}>{phone || '+91 ••••• •••••'}</Text>
                <Pressable style={styles.editChip} onPress={() => router.back()}>
                  <Text style={styles.editChipText}>Edit</Text>
                </Pressable>
              </View>
            </View>

            {/* OTP Card */}
            <View style={styles.card}>
              {error ? <Text style={styles.errorBanner}>{error}</Text> : null}

              <OtpCodeBoxes value={otp} onChange={setOtp} accentColor={NV_COLORS.white} />

              {devOtpHint ? (
                <Pressable style={styles.devBanner} onPress={() => setOtp(devOtpHint)}>
                  <Text style={styles.devBannerText}>
                    Dev OTP: {devOtpHint} (tap to autofill, or use 123456)
                  </Text>
                </Pressable>
              ) : null}

              <View style={styles.resendRow}>
                <Text style={styles.resendHint}>Didn&apos;t receive the code?</Text>
                <Pressable disabled={countdown > 0 || loading} onPress={handleResend}>
                  <Text style={[styles.resendBtnText, countdown === 0 && styles.resendBtnActive]}>
                    {countdown > 0
                      ? `Resend in 00:${String(countdown).padStart(2, '0')}`
                      : 'Resend OTP'}
                  </Text>
                </Pressable>
              </View>

              <Pressable
                style={[styles.primaryBtn, loading && styles.btnDisabled]}
                disabled={loading}
                onPress={handleVerify}
              >
                {loading ? (
                  <ActivityIndicator color={NV_COLORS.white} />
                ) : (
                  <Text style={styles.primaryBtnText}>Verify &amp; Continue</Text>
                )}
              </Pressable>
            </View>
          </View>

          <View style={styles.footer}>
            <Text style={styles.footerText}>✓ Secured by Veloce SMS Verification</Text>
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
    gap: 24,
  },
  topNav: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  backBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: NV_COLORS.surfaceCard,
    borderWidth: 1,
    borderColor: NV_COLORS.outlineVariant,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backArrow: { color: NV_COLORS.white, fontSize: 18, fontWeight: '700' },
  stepText: { color: NV_COLORS.textMuted, fontSize: 13, fontWeight: '600' },
  mainBody: { gap: 24, flex: 1, justifyContent: 'center' },
  titleBlock: { gap: 8 },
  title: { color: NV_COLORS.white, fontSize: 24, fontWeight: '700' },
  phoneSubtitleRow: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 6 },
  subtitle: { color: NV_COLORS.textMuted, fontSize: 14 },
  phoneHighlight: { color: NV_COLORS.white, fontSize: 14, fontWeight: '700' },
  editChip: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    backgroundColor: NV_COLORS.surfaceHigh,
  },
  editChipText: { color: NV_COLORS.tangerine, fontSize: 12, fontWeight: '700' },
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
  },
  resendHint: { color: NV_COLORS.textMuted, fontSize: 12 },
  resendBtnText: { color: NV_COLORS.textMuted, fontSize: 12, fontWeight: '700' },
  resendBtnActive: { color: NV_COLORS.tangerine },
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
  footer: { alignItems: 'center', paddingVertical: 8 },
  footerText: { color: NV_COLORS.textMuted, fontSize: 12 },
});
