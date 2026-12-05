import React, { useState } from 'react';
import {
  ActivityIndicator,
  Image,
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
import * as ImagePicker from 'expo-image-picker';
import { Link, useRouter } from 'expo-router';
import { ApiError, driverApi } from '../src/lib/api';
import { setPendingDriverRegistration } from '../src/lib/pendingRegistration';
import { formatIndianPhoneInput, NV_COLORS } from '../src/lib/theme';
import { VehicleClass } from '../src/lib/types';

const CLASSES: VehicleClass[] = ['BIKE', 'SEDAN', 'SUV'];

export default function DriverRegisterScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const [name, setName] = useState('');
  const [phoneInput, setPhoneInput] = useState('');
  const [vehicleClass, setVehicleClass] = useState<VehicleClass>('SEDAN');
  const [vehicleNumber, setVehicleNumber] = useState('');
  const [vehiclePhoto, setVehiclePhoto] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const pickVehiclePhoto = async (source: 'camera' | 'gallery') => {
    setError(null);
    try {
      if (source === 'camera') {
        const perm = await ImagePicker.requestCameraPermissionsAsync();
        if (!perm.granted) {
          setError('Camera permission is required to take a vehicle photo.');
          return;
        }
        const res = await ImagePicker.launchCameraAsync({
          mediaTypes: ['images'],
          allowsEditing: true,
          aspect: [4, 3],
          quality: 0.5,
          base64: true,
        });
        if (!res.canceled && res.assets[0]) {
          const asset = res.assets[0];
          const mime = asset.mimeType || 'image/jpeg';
          if (asset.base64) {
            setVehiclePhoto(`data:${mime};base64,${asset.base64}`);
          } else if (asset.uri) {
            setVehiclePhoto(asset.uri);
          }
        }
      } else {
        const perm = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (!perm.granted) {
          setError('Gallery permission is required to choose a vehicle photo.');
          return;
        }
        const res = await ImagePicker.launchImageLibraryAsync({
          mediaTypes: ['images'],
          allowsEditing: true,
          aspect: [4, 3],
          quality: 0.5,
          base64: true,
        });
        if (!res.canceled && res.assets[0]) {
          const asset = res.assets[0];
          const mime = asset.mimeType || 'image/jpeg';
          if (asset.base64) {
            setVehiclePhoto(`data:${mime};base64,${asset.base64}`);
          } else if (asset.uri) {
            setVehiclePhoto(asset.uri);
          }
        }
      }
    } catch {
      setError('Unable to capture or select vehicle photo.');
    }
  };

  const handleSubmitAndVerify = async () => {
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
    if (vehicleNumber.trim().length < 4) {
      setError('Please enter your vehicle registration number (e.g. TN 29 XX 0000).');
      return;
    }
    if (!vehiclePhoto) {
      setError('Please take or upload a clear photo of your vehicle.');
      return;
    }

    setLoading(true);
    try {
      const normalized = formatIndianPhoneInput(phoneInput);
      const formattedPlate = vehicleNumber.trim().replace(/\s+/g, ' ').toUpperCase();
      setPendingDriverRegistration({
        phone: normalized,
        name: name.trim(),
        vehicleClass,
        vehicleNumber: formattedPlate,
        vehiclePhoto,
      });

      const res = await driverApi.requestOtp(normalized);
      router.push({
        pathname: '/otp',
        params: {
          phone: res.phone,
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
          {/* Top Navigation */}
          <View style={styles.topNav}>
            <Pressable style={styles.backBtn} onPress={() => router.back()}>
              <Text style={styles.backArrow}>←</Text>
            </Pressable>
            <View style={styles.onboardingPill}>
              <Text style={styles.onboardingPillText}>ONBOARDING</Text>
            </View>
          </View>

          <View style={styles.titleBlock}>
            <Text style={styles.title}>Register Driver &amp; Vehicle</Text>
            <Text style={styles.subtitle}>
              Complete your partner details to activate your Veloce Driver account.
            </Text>
          </View>

          {/* Onboarding Card */}
          <View style={styles.card}>
            {error ? <Text style={styles.errorBanner}>{error}</Text> : null}

            <Text style={styles.label}>1. Driver Full Name</Text>
            <TextInput
              style={styles.input}
              placeholder="Karthik Subramanian"
              placeholderTextColor={NV_COLORS.textDim}
              value={name}
              onChangeText={setName}
            />

            <Text style={styles.label}>2. Phone Number</Text>
            <View style={styles.phoneBox}>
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
                onChangeText={setPhoneInput}
              />
            </View>

            <Text style={styles.label}>Vehicle Class</Text>
            <View style={styles.chipRow}>
              {CLASSES.map((c) => {
                const active = vehicleClass === c;
                return (
                  <Pressable
                    key={c}
                    style={[styles.chip, active && styles.chipActive]}
                    onPress={() => setVehicleClass(c)}
                  >
                    <Text style={[styles.chipText, active && styles.chipTextActive]}>{c}</Text>
                  </Pressable>
                );
              })}
            </View>

            <Text style={styles.label}>3. Vehicle Registration Number</Text>
            <TextInput
              style={styles.plateInput}
              autoCapitalize="characters"
              placeholder="TN 29 XX 0000"
              placeholderTextColor={NV_COLORS.textDim}
              value={vehicleNumber}
              onChangeText={(v) => setVehicleNumber(v.toUpperCase())}
            />
            <Text style={styles.hint}>Uppercase format, e.g., TN 29 XX 0000</Text>

            <Text style={styles.label}>4. Vehicle Photo Upload</Text>
            <View style={styles.uploadBox}>
              {vehiclePhoto ? (
                <View style={styles.previewContainer}>
                  <Image
                    source={{ uri: vehiclePhoto }}
                    style={styles.previewImg}
                    resizeMode="cover"
                  />
                  <View style={styles.previewFooter}>
                    <Text style={styles.previewReadyText}>Vehicle photo ready</Text>
                    <Pressable onPress={() => setVehiclePhoto(null)}>
                      <Text style={styles.retakeText}>Remove / Retake</Text>
                    </Pressable>
                  </View>
                </View>
              ) : (
                <View style={styles.uploadPrompt}>
                  <View style={styles.cameraCircle}>
                    <Text style={styles.cameraGlyph}>📷</Text>
                  </View>
                  <Text style={styles.uploadHintText}>
                    Take or upload a clear photo of your vehicle
                  </Text>
                </View>
              )}

              <View style={styles.photoBtnRow}>
                <Pressable
                  style={styles.photoBtn}
                  onPress={() => pickVehiclePhoto('camera')}
                >
                  <Text style={styles.photoBtnText}>Take Photo</Text>
                </Pressable>
                <Pressable
                  style={styles.photoBtn}
                  onPress={() => pickVehiclePhoto('gallery')}
                >
                  <Text style={styles.photoBtnText}>Choose from Gallery</Text>
                </Pressable>
              </View>
            </View>
          </View>

          <Pressable
            style={[styles.primaryBtn, loading && styles.btnDisabled]}
            disabled={loading}
            onPress={handleSubmitAndVerify}
          >
            {loading ? (
              <ActivityIndicator color={NV_COLORS.white} />
            ) : (
              <Text style={styles.primaryBtnText}>Submit &amp; Verify Phone →</Text>
            )}
          </Pressable>

          <View style={styles.footer}>
            <Text style={styles.footerText}>Already registered? </Text>
            <Link href="/login" asChild>
              <Pressable hitSlop={8}>
                <Text style={styles.footerLink}>Sign In</Text>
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
    paddingHorizontal: 20,
    gap: 16,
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
  onboardingPill: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
    backgroundColor: NV_COLORS.primaryContainer,
    borderWidth: 1,
    borderColor: NV_COLORS.tangerine,
  },
  onboardingPillText: {
    color: NV_COLORS.tangerine,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.6,
  },
  titleBlock: { gap: 6 },
  title: { color: NV_COLORS.white, fontSize: 24, fontWeight: '700' },
  subtitle: { color: NV_COLORS.textMuted, fontSize: 14, lineHeight: 20 },
  card: {
    backgroundColor: NV_COLORS.surfaceCard,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: NV_COLORS.outlineVariant,
    padding: 20,
    gap: 10,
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
    minHeight: 50,
    borderRadius: 12,
    backgroundColor: NV_COLORS.surfaceLow,
    borderWidth: 1,
    borderColor: NV_COLORS.outlineVariant,
    paddingHorizontal: 14,
    color: NV_COLORS.white,
    fontSize: 15,
  },
  phoneBox: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 50,
    borderRadius: 12,
    backgroundColor: NV_COLORS.surfaceLow,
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
  phoneInput: { flex: 1, color: NV_COLORS.white, fontSize: 16, fontWeight: '700' },
  chipRow: { flexDirection: 'row', gap: 8 },
  chip: {
    flex: 1,
    minHeight: 42,
    borderRadius: 12,
    backgroundColor: NV_COLORS.surfaceLow,
    borderWidth: 1,
    borderColor: NV_COLORS.outlineVariant,
    justifyContent: 'center',
    alignItems: 'center',
  },
  chipActive: {
    backgroundColor: NV_COLORS.primaryContainer,
    borderWidth: 2,
    borderColor: NV_COLORS.tangerine,
  },
  chipText: { color: NV_COLORS.textMuted, fontSize: 12, fontWeight: '700' },
  chipTextActive: { color: NV_COLORS.white },
  plateInput: {
    minHeight: 54,
    borderRadius: 12,
    backgroundColor: NV_COLORS.surfaceLow,
    borderWidth: 1.5,
    borderColor: NV_COLORS.tangerine,
    paddingHorizontal: 14,
    color: NV_COLORS.white,
    fontSize: 20,
    fontWeight: '700',
    letterSpacing: 1.5,
  },
  hint: { color: NV_COLORS.textMuted, fontSize: 11 },
  uploadBox: {
    borderRadius: 16,
    backgroundColor: NV_COLORS.surfaceLow,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: NV_COLORS.white,
    padding: 12,
    gap: 12,
  },
  uploadPrompt: { alignItems: 'center', gap: 8, paddingVertical: 8 },
  cameraCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: NV_COLORS.primaryContainer,
    borderWidth: 1,
    borderColor: NV_COLORS.tangerine,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cameraGlyph: { fontSize: 20 },
  uploadHintText: {
    color: NV_COLORS.textMuted,
    fontSize: 13,
    textAlign: 'center',
  },
  previewContainer: { borderRadius: 12, overflow: 'hidden', backgroundColor: NV_COLORS.surfaceHigh },
  previewImg: { width: '100%', height: 148 },
  previewFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  previewReadyText: { color: NV_COLORS.tangerine, fontSize: 12, fontWeight: '700' },
  retakeText: { color: NV_COLORS.operaRed, fontSize: 12, fontWeight: '700' },
  photoBtnRow: { flexDirection: 'row', gap: 8 },
  photoBtn: {
    flex: 1,
    minHeight: 44,
    borderRadius: 12,
    backgroundColor: NV_COLORS.surfaceHigh,
    borderWidth: 1,
    borderColor: NV_COLORS.tangerine,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 8,
  },
  photoBtnText: { color: NV_COLORS.white, fontSize: 12, fontWeight: '700' },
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
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom: 8,
  },
  footerText: { color: NV_COLORS.textMuted, fontSize: 13 },
  footerLink: { color: NV_COLORS.tangerine, fontSize: 13, fontWeight: '700' },
});
