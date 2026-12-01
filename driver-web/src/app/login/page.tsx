'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Car, Loader2, LogIn } from 'lucide-react';
import { ApiError, driverApiClient } from '@/lib/api-client';
import { LoginSchema } from '@/lib/schemas';
import { useDriverAuthStore } from '@/store/useDriverAuthStore';

export default function DriverLoginPage() {
  const router = useRouter();
  const setAuth = useDriverAuthStore((s) => s.setAuth);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const parsed = LoginSchema.safeParse({ email, password });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message || 'Please check your credentials');
      return;
    }

    setSubmitting(true);
    try {
      const res = await driverApiClient.login(parsed.data);

      if (res.user.role !== 'DRIVER') {
        setError(
          `This account has role ${res.user.role}. Riders and Admins must sign in at the Rider/Admin portal (http://localhost:3001).`
        );
        return;
      }

      setAuth(res.token, res.user);
      router.push('/');
    } catch (err: unknown) {
      if (err instanceof ApiError) {
        setError(err.message);
      } else {
        setError('Unable to sign in. Verify the backend is running on port 4000.');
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
          Driver Portal
        </span>
        <h1 className="text-xl font-bold text-white">Driver Sign In</h1>
        <p className="mt-1 text-sm text-slate-400">
          Sign in to go online and accept rides in the corridor.
        </p>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          {error && (
            <div className="rounded-lg border border-rose-500/30 bg-rose-500/10 px-3.5 py-2.5 text-xs text-rose-300">
              {error}
            </div>
          )}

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
              placeholder="Enter your password"
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-emerald-500 focus:outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-500 disabled:opacity-60"
          >
            {submitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Signing in...
              </>
            ) : (
              <>
                <LogIn className="h-4 w-4" />
                Sign In to Driver Console
              </>
            )}
          </button>
        </form>

        <div className="mt-5 border-t border-slate-800 pt-4 text-center text-sm text-slate-400">
          New driver partner?{' '}
          <Link href="/register" className="font-semibold text-emerald-400 hover:text-emerald-300">
            Create a Driver account
          </Link>
        </div>
      </div>
    </div>
  );
}
