'use client';

import React, { Suspense, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { KeyRound, Loader2, LogIn, Phone, Shield } from 'lucide-react';
import { AuthCard } from '@/components/auth/AuthCard';
import { ApiError, apiClient } from '@/lib/api-client';
import { LoginSchema } from '@/lib/schemas';
import { useAuthStore } from '@/store/useAuthStore';

function formatIndianPhoneInput(raw: string): string {
  const trimmed = raw.trim();
  if (trimmed.startsWith('+')) return trimmed;
  const digits = trimmed.replace(/\D/g, '');
  if (digits.length === 10) return `+91${digits}`;
  if (digits.length === 12 && digits.startsWith('91')) return `+${digits}`;
  return `+91${digits}`;
}

function LoginFormContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const setAuth = useAuthStore((s) => s.setAuth);

  const [mode, setMode] = useState<'otp' | 'admin'>('otp');
  const [phoneInput, setPhoneInput] = useState('');
  const [otp, setOtp] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [devOtpHint, setDevOtpHint] = useState<string | null>(null);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const redirectTarget = searchParams.get('redirect');

  const handleRequestOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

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
      setError(err instanceof ApiError ? err.message : 'Unable to send OTP. Please verify backend connectivity.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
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
      });

      if (res.user.role === 'DRIVER') {
        setError('Driver accounts should sign in through the Driver app or Driver Portal.');
        return;
      }

      setAuth(res.token, res.user);
      router.push(redirectTarget && !redirectTarget.startsWith('/admin') ? redirectTarget : '/');
    } catch (err: unknown) {
      setError(err instanceof ApiError ? err.message : 'OTP verification failed.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleAdminSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const parsed = LoginSchema.safeParse({ email, password });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message || 'Please check your credentials');
      return;
    }

    setSubmitting(true);
    try {
      const res = await apiClient.login(parsed.data);

      if (res.user.role === 'DRIVER') {
        setError('Driver accounts should sign in through the dedicated Driver Portal.');
        return;
      }

      setAuth(res.token, res.user);

      if (res.user.role === 'ADMIN') {
        router.push(redirectTarget || '/admin');
      } else {
        router.push(redirectTarget && !redirectTarget.startsWith('/admin') ? redirectTarget : '/');
      }
    } catch (err: unknown) {
      setError(err instanceof ApiError ? err.message : 'Unable to sign in.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthCard
      title="Welcome back"
      subtitle={
        mode === 'otp'
          ? 'Sign in with your phone number and 6-digit OTP.'
          : 'Sign in with your Operations Admin email and password.'
      }
      footer={
        <>
          New to Veloce?{' '}
          <Link href="/register" className="font-semibold text-indigo-400 hover:text-indigo-300">
            Create a Rider account
          </Link>
        </>
      }
    >
      {mode === 'otp' ? (
        <form onSubmit={otpSent ? handleVerifyOtp : handleRequestOtp} className="space-y-4">
          {error && (
            <div className="rounded-lg border border-rose-500/30 bg-rose-500/10 px-3.5 py-2.5 text-xs text-rose-300">
              {error}
            </div>
          )}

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
                {otpSent ? 'Verifying OTP...' : 'Sending OTP...'}
              </>
            ) : otpSent ? (
              <>
                <KeyRound className="h-4 w-4" />
                Verify & Sign In
              </>
            ) : (
              <>
                <Phone className="h-4 w-4" />
                Send OTP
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
              Change phone number / resend OTP
            </button>
          )}
        </form>
      ) : (
        <form onSubmit={handleAdminSubmit} className="space-y-4">
          {error && (
            <div className="rounded-lg border border-rose-500/30 bg-rose-500/10 px-3.5 py-2.5 text-xs text-rose-300">
              {error}
            </div>
          )}

          <div>
            <label htmlFor="email" className="mb-1.5 block text-xs font-medium text-slate-300">
              Admin Email
            </label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@veloce.ai"
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label htmlFor="password" className="mb-1.5 block text-xs font-medium text-slate-300">
              Password
            </label>
            <input
              id="password"
              type="password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {submitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Signing in...
              </>
            ) : (
              <>
                <LogIn className="h-4 w-4" />
                Sign In as Admin
              </>
            )}
          </button>
        </form>
      )}

      <div className="mt-4 border-t border-slate-800 pt-3 text-center">
        <button
          type="button"
          onClick={() => {
            setError(null);
            setMode(mode === 'otp' ? 'admin' : 'otp');
          }}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 hover:text-slate-200"
        >
          <Shield className="h-3.5 w-3.5" />
          {mode === 'otp' ? 'Operations Admin Email Sign In' : 'Back to Rider Phone + OTP Sign In'}
        </button>
      </div>
    </AuthCard>
  );
}

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-slate-950 text-slate-400">
          Loading...
        </div>
      }
    >
      <LoginFormContent />
    </Suspense>
  );
}
