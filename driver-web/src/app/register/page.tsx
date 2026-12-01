'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Car, Loader2, UserPlus } from 'lucide-react';
import { ApiError, driverApiClient } from '@/lib/api-client';
import { RegisterDriverSchema, VehicleClass } from '@/lib/schemas';
import { useDriverAuthStore } from '@/store/useDriverAuthStore';

const VEHICLE_CLASSES: Array<{ value: VehicleClass; label: string }> = [
  { value: 'BIKE', label: 'Moto Bike' },
  { value: 'SEDAN', label: 'Comfort Sedan' },
  { value: 'SUV', label: 'Executive SUV' },
];

export default function DriverRegisterPage() {
  const router = useRouter();
  const setAuth = useDriverAuthStore((s) => s.setAuth);

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [vehicleClass, setVehicleClass] = useState<VehicleClass>('SEDAN');
  const [vehicleNumber, setVehicleNumber] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const parsed = RegisterDriverSchema.safeParse({
      name,
      phone,
      email,
      password,
      vehicleClass,
      vehicleNumber,
    });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message || 'Please check your registration details');
      return;
    }

    setSubmitting(true);
    try {
      const res = await driverApiClient.registerDriver(parsed.data);
      setAuth(res.token, res.user);
      router.push('/');
    } catch (err: unknown) {
      if (err instanceof ApiError) {
        setError(err.message);
      } else {
        setError('Unable to create driver account. Verify the backend is running on port 4000.');
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#0a0d14] px-4 py-10 text-slate-100">
      <div className="mb-6 flex items-center gap-2.5">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-600 text-white shadow-lg shadow-emerald-600/30">
          <Car className="h-5 w-5" />
        </div>
        <div>
          <span className="text-lg font-bold tracking-tight text-white">Veloce</span>
          <span className="ml-2 rounded bg-emerald-500/20 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-emerald-300">
            Driver Partner
          </span>
        </div>
      </div>

      <div className="w-full max-w-md rounded-2xl border border-slate-800 bg-slate-900/90 p-6 shadow-2xl">
        <span className="mb-2 inline-block rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-emerald-300">
          Driver Registration
        </span>
        <h1 className="text-xl font-bold text-white">Become a Veloce Driver</h1>
        <p className="mt-1 text-sm text-slate-400">
          Register your vehicle to go online and receive live ride offers.
        </p>

        <form onSubmit={handleSubmit} className="mt-5 space-y-3.5">
          {error && (
            <div className="rounded-lg border border-rose-500/30 bg-rose-500/10 px-3.5 py-2.5 text-xs text-rose-300">
              {error}
            </div>
          )}

          <div>
            <label htmlFor="name" className="mb-1 block text-xs font-medium text-slate-300">
              Full Name
            </label>
            <input
              id="name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Karthik Raja"
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-emerald-500 focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="phone" className="mb-1 block text-xs font-medium text-slate-300">
              Phone Number
            </label>
            <input
              id="phone"
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+91 98765 43210"
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-emerald-500 focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="email" className="mb-1 block text-xs font-medium text-slate-300">
              Email Address
            </label>
            <input
              id="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="driver@veloce.ai"
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-emerald-500 focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="password" className="mb-1 block text-xs font-medium text-slate-300">
              Password
            </label>
            <input
              id="password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="At least 6 characters"
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-emerald-500 focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="vehicleClass" className="mb-1 block text-xs font-medium text-slate-300">
                Vehicle Class
              </label>
              <select
                id="vehicleClass"
                value={vehicleClass}
                onChange={(e) => setVehicleClass(e.target.value as VehicleClass)}
                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2.5 text-sm text-white focus:border-emerald-500 focus:outline-none"
              >
                {VEHICLE_CLASSES.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="vehicleNumber" className="mb-1 block text-xs font-medium text-slate-300">
                Plate Number
              </label>
              <input
                id="vehicleNumber"
                type="text"
                required
                value={vehicleNumber}
                onChange={(e) => setVehicleNumber(e.target.value.toUpperCase())}
                placeholder="TN-29-AB-1234"
                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2.5 text-sm uppercase text-white placeholder-slate-500 focus:border-emerald-500 focus:outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="mt-2 flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-500 disabled:opacity-60"
          >
            {submitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Creating Driver Account...
              </>
            ) : (
              <>
                <UserPlus className="h-4 w-4" />
                Register as Driver
              </>
            )}
          </button>
        </form>

        <div className="mt-5 border-t border-slate-800 pt-4 text-center text-sm text-slate-400">
          Already registered?{' '}
          <Link href="/login" className="font-semibold text-emerald-400 hover:text-emerald-300">
            Driver Sign In
          </Link>
        </div>
      </div>
    </div>
  );
}
