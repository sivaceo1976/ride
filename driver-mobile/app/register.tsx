import React, { useState } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Link, useRouter } from 'expo-router';
import { useAuth } from '../src/context/AuthContext';
import { ApiError, driverApi } from '../src/lib/api';
import { VehicleClass } from '../src/lib/types';

const CLASSES: VehicleClass[] = ['BIKE', 'SEDAN', 'SUV'];

export default function DriverRegisterScreen() {
  const router = useRouter();
  const { setAuth } = useAuth();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [vehicleClass, setVehicleClass] = useState<VehicleClass>('SEDAN');
  const [vehicleNumber, setVehicleNumber] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    setError(null);
    if (
      name.trim().length < 2 ||
      phone.trim().length < 7 ||
      !email.trim() ||
      password.length < 6 ||
      vehicleNumber.trim().length < 2
    ) {
      setError('Please complete all fields (password min 6 chars, plate required).');
      return;
    }

    setLoading(true);
    try {
      const res = await driverApi.registerDriver({
        name: name.trim(),
        phone: phone.trim(),
        email: email.trim().toLowerCase(),
        password,
        vehicleClass,
        vehicleNumber: vehicleNumber.trim().toUpperCase(),
      });
      await setAuth(res.token, res.user);
      router.replace('/');
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Unable to reach backend server');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.flex}
      >
        <ScrollView contentContainerStyle={styles.container}>
          <View style={styles.header}>
            <Text style={styles.brand}>DRIVER PARTNER</Text>
            <Text style={styles.title}>Driver Registration</Text>
            <Text style={styles.subtitle}>Register your vehicle to accept rides.</Text>
          </View>

          <View style={styles.card}>
            {error ? <Text style={styles.error}>{error}</Text> : null}

            <Text style={styles.label}>Full Name</Text>
            <TextInput
              style={styles.input}
              placeholder="Karthik Raja"
              placeholderTextColor="#64748b"
              value={name}
              onChangeText={setName}
            />

            <Text style={styles.label}>Phone Number</Text>
            <TextInput
              style={styles.input}
              keyboardType="phone-pad"
              placeholder="+91 98765 43210"
              placeholderTextColor="#64748b"
              value={phone}
              onChangeText={setPhone}
            />

            <Text style={styles.label}>Email</Text>
            <TextInput
              style={styles.input}
              autoCapitalize="none"
              keyboardType="email-address"
              placeholder="driver@veloce.ai"
              placeholderTextColor="#64748b"
              value={email}
              onChangeText={setEmail}
            />

            <Text style={styles.label}>Password</Text>
            <TextInput
              style={styles.input}
              secureTextEntry
              placeholder="At least 6 characters"
              placeholderTextColor="#64748b"
              value={password}
              onChangeText={setPassword}
            />

            <Text style={styles.label}>Vehicle Class</Text>
            <View style={styles.chipRow}>
              {CLASSES.map((c) => (
                <Pressable
                  key={c}
                  style={[styles.chip, vehicleClass === c && styles.chipActive]}
                  onPress={() => setVehicleClass(c)}
                >
                  <Text style={styles.chipText}>{c}</Text>
                </Pressable>
              ))}
            </View>

            <Text style={styles.label}>Plate Number</Text>
            <TextInput
              style={styles.input}
              autoCapitalize="characters"
              placeholder="TN-29-AB-1234"
              placeholderTextColor="#64748b"
              value={vehicleNumber}
              onChangeText={(v) => setVehicleNumber(v.toUpperCase())}
            />

            <Pressable
              style={[styles.button, loading && styles.buttonDisabled]}
              disabled={loading}
              onPress={handleRegister}
            >
              {loading ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Text style={styles.buttonText}>Register as Driver</Text>
              )}
            </Pressable>

            <View style={styles.footer}>
              <Text style={styles.footerText}>Already registered? </Text>
              <Link href="/login" asChild>
                <Pressable>
                  <Text style={styles.link}>Sign In</Text>
                </Pressable>
              </Link>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#0a0d14' },
  flex: { flex: 1 },
  container: { flexGrow: 1, justifyContent: 'center', padding: 20 },
  header: { marginBottom: 20 },
  brand: { color: '#34d399', fontSize: 12, fontWeight: '800', letterSpacing: 1.5, marginBottom: 6 },
  title: { color: '#f8fafc', fontSize: 26, fontWeight: '700' },
  subtitle: { color: '#94a3b8', fontSize: 14, marginTop: 4 },
  card: {
    backgroundColor: '#111827',
    borderRadius: 18,
    padding: 20,
    borderWidth: 1,
    borderColor: '#1e293b',
  },
  error: {
    backgroundColor: 'rgba(244,63,94,0.12)',
    borderColor: 'rgba(244,63,94,0.4)',
    borderWidth: 1,
    color: '#fda4af',
    padding: 10,
    borderRadius: 10,
    marginBottom: 14,
    fontSize: 13,
  },
  label: { color: '#cbd5e1', fontSize: 12, fontWeight: '600', marginBottom: 6, marginTop: 10 },
  input: {
    backgroundColor: '#0a0d14',
    borderWidth: 1,
    borderColor: '#334155',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 11,
    color: '#f8fafc',
    fontSize: 15,
  },
  chipRow: { flexDirection: 'row', gap: 8 },
  chip: {
    flex: 1,
    backgroundColor: '#0a0d14',
    borderWidth: 1,
    borderColor: '#334155',
    borderRadius: 10,
    paddingVertical: 10,
    alignItems: 'center',
  },
  chipActive: { borderColor: '#10b981', backgroundColor: 'rgba(16,185,129,0.2)' },
  chipText: { color: '#f8fafc', fontSize: 12, fontWeight: '700' },
  button: {
    backgroundColor: '#059669',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 20,
  },
  buttonDisabled: { opacity: 0.6 },
  buttonText: { color: '#ffffff', fontSize: 15, fontWeight: '700' },
  footer: { flexDirection: 'row', justifyContent: 'center', marginTop: 18 },
  footerText: { color: '#94a3b8', fontSize: 13 },
  link: { color: '#34d399', fontSize: 13, fontWeight: '700' },
});
