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

export default function RiderRegisterScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const [name, setName] = useState('');
  const [phoneInput, setPhoneInput] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleRegisterSendOtp = async () => {
    setError(null);
    if (name.trim().length < 2) {
      setError('Please enter your full name (at least 2 characters).');
      return;
    }
    const digits = phoneInput.replace(/\D/g, '');
    if (digits.length < 10) {
      setError('Please enter a valid 10-digit mobile number.');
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
          name: name.trim(),
          devOtp: res.devOtp || '',
          mode: 'register',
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
          {/* Top Back Nav */}
          <View style={styles.topNav}>
            <Pressable style={styles.backBtn} onPress={() => router.back()}>
              <Text style={styles.backArrow}>←</Text>
            </Pressable>
            <Text style={styles.badgeText}>New Account</Text>
          </View>

          <View style={styles.mainBody}>
            <View style={styles.headerText}>
              <Text style={styles.title}>Create your rider account</Text>
              <Text style={styles.subtitle}>
                Just your name and mobile number to get moving across the city.
              </Text>
            </View>

            <View style={styles.card}>
              {error ? <Text style={styles.errorBanner}>{error}</Text> : null}

              <Text style={styles.label}>Full Name</Text>
              <TextInput
                style={styles.input}
                placeholder="Arjun Subramanian"
                placeholderTextColor={NV_COLORS.textDim}
                value={name}
                onChangeText={setName}
              />

              <Text style={styles.label}>Phone Number</Text>
              <View style={styles.phoneBox}>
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
                  onChangeText={setPhoneInput}
                />
              </View>

              <Pressable
                style={[styles.primaryBtn, loading && styles.btnDisabled]}
                disabled={loading}
                onPress={handleRegisterSendOtp}
              >
                {loading ? (
                  <ActivityIndicator color={NV_COLORS.white} />
                ) : (
                  <Text style={styles.primaryBtnText}>Register &amp; Send OTP</Text>
                )}
              </Pressable>
            </View>
          </View>

          <View style={styles.footer}>
            <Text style={styles.footerText}>Already registered? </Text>
            <Link href="/login" asChild>
              <Pressable hitSlop={8}>
                <Text style={styles.footerLink}>Log in</Text>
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
  badgeText: { color: NV_COLORS.tangerine, fontSize: 13, fontWeight: '700' },
  mainBody: { gap: 20, flex: 1, justifyContent: 'center' },
  headerText: { gap: 6 },
  title: { color: NV_COLORS.white, fontSize: 24, fontWeight: '700' },
  subtitle: { color: NV_COLORS.textMuted, fontSize: 14, lineHeight: 20 },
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
  label: { color: NV_COLORS.white, fontSize: 13, fontWeight: '600', marginTop: 4 },
  input: {
    minHeight: 52,
    borderRadius: 14,
    backgroundColor: NV_COLORS.surfaceHigh,
    borderWidth: 1,
    borderColor: NV_COLORS.outlineVariant,
    paddingHorizontal: 16,
    color: NV_COLORS.white,
    fontSize: 16,
  },
  phoneBox: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 52,
    borderRadius: 14,
    backgroundColor: NV_COLORS.surfaceHigh,
    borderWidth: 1,
    borderColor: NV_COLORS.outlineVariant,
    paddingHorizontal: 14,
    gap: 10,
  },
  prefixBlock: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingRight: 10,
    borderRightWidth: 1,
    borderRightColor: NV_COLORS.outlineVariant,
  },
  countryTag: { color: NV_COLORS.tangerine, fontSize: 13, fontWeight: '700' },
  prefixNum: { color: NV_COLORS.white, fontSize: 14, fontWeight: '700' },
  phoneInput: {
    flex: 1,
    color: NV_COLORS.white,
    fontSize: 16,
    fontWeight: '700',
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
  primaryBtnText: { color: NV_COLORS.white, fontSize: 16, fontWeight: '700' },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 8,
  },
  footerText: { color: NV_COLORS.textMuted, fontSize: 14 },
  footerLink: { color: NV_COLORS.tangerine, fontSize: 15, fontWeight: '700' },
});
