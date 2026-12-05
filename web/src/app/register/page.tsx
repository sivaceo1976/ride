'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { KeyRound, Loader2, Phone, UserPlus } from 'lucide-react';
import { AuthCard } from '@/components/auth/AuthCard';
import { ApiError, apiClient } from '@/lib/api-client';
import { useAuthStore } from '@/store/useAuthStore';

function formatIndianPhoneInput(raw: string): string {
  const trimmed = raw.trim();
  if (trimmed.startsWith('+')) return trimmed;
  const digits = trimmed.replace(/\D/g, '');
  if (digits.length === 10) return `+91${digits}`;
  if (digits.length === 12 && digits.startsWith('91')) return `+${digits}`;
  return `+91${digits}`;
}

export default function RegisterPage() {
  const router = useRouter();
  const setAuth = useAuthStore((s) => s.setAuth);

  const [name, setName] = useState('');
  const [phoneInput, setPhoneInput] = useState('');
  const [otp, setOtp] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [devOtpHint, setDevOtpHint] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleRequestOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (name.trim().length < 2) {
      setError('Full name must be at least 2 characters.');
      return;
    }

    const digits = phoneInput.replace(/\D/g, '');
    if (digits.length < 10) {
      setError('Please enter a valid 10-digit phone number.');
      return;
    }

    setSubmitting(true);
    try {
      const normalized = formatIndianPhoneInput(phoneInput);
      const res = await apiClient.requestOtp(normalized);
      setOtpSent(true);
      setDevOtpHint(res.devOtp ?? null);
    } catch (err: unknown) {
      setError(err instanceof ApiError ? err.message : 'Unable to send OTP.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleVerifyAndRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const cleanOtp = otp.replace(/\D/g, '');
    if (cleanOtp.length !== 6) {
      setError('Enter the 6-digit OTP code.');
      return;
    }

    setSubmitting(true);
    try {
      const normalized = formatIndianPhoneInput(phoneInput);
      const res = await apiClient.verifyOtp({
        phone: normalized,
        otp: cleanOtp,
        name: name.trim(),
      });
      setAuth(res.token, res.user);
      router.push('/');
    } catch (err: unknown) {
      setError(err instanceof ApiError ? err.message : 'Registration failed.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthCard
      badge="Rider Account"
      title="Create your Rider account"
      subtitle="Verify your mobile number to request rides and track live drivers."
      footer={
        <>
          Already have an account?{' '}
          <Link href="/login" className="font-semibold text-indigo-400 hover:text-indigo-300">
            Sign in
          </Link>
        </>
      }
    >
      <form onSubmit={otpSent ? handleVerifyAndRegister : handleRequestOtp} className="space-y-4">
        {error && (
          <div className="rounded-lg border border-rose-500/30 bg-rose-500/10 px-3.5 py-2.5 text-xs text-rose-300">
            {error}
          </div>
        )}

        <div>
          <label htmlFor="name" className="mb-1.5 block text-xs font-medium text-slate-300">
            Full Name
          </label>
          <input
            id="name"
            type="text"
            autoComplete="name"
            required
            disabled={otpSent}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Alex Morgan"
            className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 disabled:opacity-60"
          />
        </div>

        <div>
          <label htmlFor="phone" className="mb-1.5 block text-xs font-medium text-slate-300">
            Phone Number
          </label>
          <div className="flex gap-2">
            <span className="inline-flex items-center rounded-lg border border-slate-700 bg-slate-950 px-3 text-sm font-semibold text-indigo-400">
              +91
            </span>
            <input
              id="phone"
              type="tel"
              autoComplete="tel"
              required
              disabled={otpSent}
              value={phoneInput}
              onChange={(e) => setPhoneInput(e.target.value)}
              placeholder="98765 43210"
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 disabled:opacity-60"
            />
          </div>
        </div>

        {otpSent && (
          <div>
            <label htmlFor="otp" className="mb-1.5 block text-xs font-medium text-slate-300">
              6-Digit OTP
            </label>
            <input
              id="otp"
              type="text"
              inputMode="numeric"
              maxLength={6}
              required
              value={otp}
              onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
              placeholder="••••••"
              className="w-full rounded-lg border border-indigo-500/70 bg-slate-950 px-3.5 py-2.5 text-center font-mono text-lg font-bold tracking-[0.4em] text-white placeholder-slate-500 focus:border-indigo-400 focus:outline-none focus:ring-1 focus:ring-indigo-400"
            />
            {devOtpHint && (
              <button
                type="button"
                onClick={() => setOtp(devOtpHint)}
                className="mt-2 w-full text-center text-xs font-medium text-indigo-400 hover:text-indigo-300"
              >
                Dev OTP: {devOtpHint} (click to autofill, or use 123456)
              </button>
            )}
          </div>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              {otpSent ? 'Creating Account...' : 'Sending OTP...'}
            </>
          ) : otpSent ? (
            <>
              <KeyRound className="h-4 w-4" />
              Verify & Create Rider Account
            </>
          ) : (
            <>
              <Phone className="h-4 w-4" />
              Send OTP & Continue
            </>
          )}
        </button>

        {otpSent && (
          <button
            type="button"
            onClick={() => {
              setOtpSent(false);
              setOtp('');
              setDevOtpHint(null);
            }}
            className="w-full text-center text-xs font-medium text-slate-400 hover:text-slate-200"
          >
            Edit details / resend OTP
          </button>
        )}

        <p className="flex items-center justify-center gap-1.5 text-center text-[11px] text-slate-500">
          <UserPlus className="h-3.5 w-3.5" />
          Drivers register via the Driver mobile app.
        </p>
      </form>
    </AuthCard>
  );
}
