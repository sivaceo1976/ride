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
import { ApiError, riderApi } from '../src/lib/api';
import { formatIndianPhoneInput, NV_COLORS } from '../src/lib/theme';

export default function RiderLoginScreen() {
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
      const normalized = formatIndianPhoneInput(phoneInput);
      const res = await riderApi.requestOtp(normalized);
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
          {/* Brand Header */}
          <View style={styles.header}>
            <View style={styles.brandRow}>
              <View style={styles.logoBox}>
                <Text style={styles.logoMark}>V</Text>
              </View>
              <View>
                <Text style={styles.brandName}>Veloce Rider</Text>
                <Text style={styles.brandSub}>INDIA URBAN MOBILITY</Text>
              </View>
            </View>

            <Text style={styles.headline}>Rides built for Indian roads</Text>
            <Text style={styles.subtitle}>
              Enter your mobile number to sign in with a quick one-time verification code.
            </Text>
          </View>

          {/* Login Card */}
          <View style={styles.card}>
            {error ? <Text style={styles.errorBanner}>{error}</Text> : null}

            <Text style={styles.label}>Mobile Number</Text>
            <View style={[styles.phoneBox, focused && styles.phoneBoxFocused]}>
              <View style={styles.prefixBlock}>
                <Text style={styles.countryTag}>IN</Text>
                <Text style={styles.prefixNum}>+91</Text>
              </View>
              <TextInput
                style={styles.phoneInput}
                keyboardType="phone-pad"
                maxLength={14}
                placeholder="98401 48290"
                placeholderTextColor={NV_COLORS.textDim}
                value={phoneInput}
                onFocus={() => setFocused(true)}
                onBlur={() => setFocused(false)}
                onChangeText={setPhoneInput}
              />
            </View>
            <Text style={styles.hint}>We will send a 6-digit SMS OTP to this number</Text>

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

          {/* Footer Link */}
          <View style={styles.footer}>
            <Text style={styles.footerText}>New rider? </Text>
            <Link href="/register" asChild>
              <Pressable hitSlop={8}>
                <Text style={styles.footerLink}>Create an account</Text>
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
    gap: 24,
  },
  header: { gap: 12, marginTop: 8 },
  brandRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  logoBox: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: NV_COLORS.surfaceCard,
    borderWidth: 1,
    borderColor: NV_COLORS.outlineVariant,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoMark: {
    color: NV_COLORS.tangerine,
    fontSize: 24,
    fontWeight: '800',
  },
  brandName: {
    color: NV_COLORS.white,
    fontSize: 20,
    fontWeight: '700',
  },
  brandSub: {
    color: NV_COLORS.tangerine,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.8,
  },
  headline: {
    color: NV_COLORS.white,
    fontSize: 28,
    fontWeight: '700',
    lineHeight: 34,
    marginTop: 4,
  },
  subtitle: {
    color: NV_COLORS.textMuted,
    fontSize: 14,
    lineHeight: 20,
  },
  card: {
    backgroundColor: NV_COLORS.surfaceCard,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: NV_COLORS.outlineVariant,
    padding: 20,
    gap: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.45,
    shadowRadius: 20,
    elevation: 10,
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
  label: {
    color: NV_COLORS.white,
    fontSize: 13,
    fontWeight: '600',
  },
  phoneBox: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 56,
    borderRadius: 14,
    backgroundColor: NV_COLORS.surfaceHigh,
    borderWidth: 1.5,
    borderColor: NV_COLORS.outlineVariant,
    paddingHorizontal: 14,
    gap: 10,
  },
  phoneBoxFocused: {
    borderColor: NV_COLORS.white,
  },
  prefixBlock: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingRight: 10,
    borderRightWidth: 1,
    borderRightColor: NV_COLORS.outlineVariant,
  },
  countryTag: {
    color: NV_COLORS.tangerine,
    fontSize: 13,
    fontWeight: '700',
  },
  prefixNum: {
    color: NV_COLORS.white,
    fontSize: 15,
    fontWeight: '700',
  },
  phoneInput: {
    flex: 1,
    color: NV_COLORS.white,
    fontSize: 20,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  hint: {
    color: NV_COLORS.textMuted,
    fontSize: 12,
  },
  primaryBtn: {
    minHeight: 54,
    borderRadius: 16,
    backgroundColor: NV_COLORS.tangerine,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 8,
    shadowColor: NV_COLORS.tangerine,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.45,
    shadowRadius: 14,
    elevation: 8,
  },
  btnDisabled: { opacity: 0.6 },
  primaryBtnText: {
    color: NV_COLORS.white,
    fontSize: 16,
    fontWeight: '700',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 8,
  },
  footerText: {
    color: NV_COLORS.textMuted,
    fontSize: 14,
  },
  footerLink: {
    color: NV_COLORS.tangerine,
    fontSize: 15,
    fontWeight: '700',
  },
});
