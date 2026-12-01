'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Navigation, ShieldAlert, Radio, Car, LogIn, LogOut, UserPlus } from 'lucide-react';
import { WsConnectionStatus } from '@/lib/ws-client';
import { useAuthStore } from '@/store/useAuthStore';

interface NavbarProps {
  wsStatus: WsConnectionStatus;
  backendReachable?: boolean;
}

export function Navbar({ wsStatus, backendReachable = false }: NavbarProps) {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith('/admin');
  const { user, logout } = useAuthStore();

  const statusColor =
    wsStatus === 'CONNECTED'
      ? 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30'
      : wsStatus === 'RECONNECTING' || wsStatus === 'CONNECTING'
      ? 'bg-amber-500/15 text-amber-400 border-amber-500/30'
      : 'bg-slate-800 text-slate-400 border-slate-700';

  const dotColor =
    wsStatus === 'CONNECTED'
      ? 'bg-emerald-400'
      : wsStatus === 'RECONNECTING' || wsStatus === 'CONNECTING'
      ? 'bg-amber-400 animate-pulse'
      : 'bg-slate-500';

  return (
    <header className="flex h-14 shrink-0 items-center justify-between border-b border-slate-800 bg-slate-950 px-5">
      <div className="flex items-center gap-6">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-white shadow-md shadow-indigo-600/30">
            <Car className="h-4 w-4" />
          </div>
          <div className="leading-tight">
            <span className="text-sm font-bold tracking-tight text-white">Veloce</span>
            <span className="ml-1.5 rounded bg-indigo-500/20 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-indigo-300">
              AI Mobility
            </span>
          </div>
        </Link>

        <nav className="flex items-center gap-1">
          <Link
            href="/"
            className={`flex items-center gap-2 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
              !isAdmin
                ? 'bg-slate-800 text-white'
                : 'text-slate-400 hover:bg-slate-900 hover:text-slate-200'
            }`}
          >
            <Navigation className="h-3.5 w-3.5" />
            Rider Booking
          </Link>
          {user?.role === 'ADMIN' && (
            <Link
              href="/admin"
              className={`flex items-center gap-2 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                isAdmin
                  ? 'bg-slate-800 text-white'
                  : 'text-slate-400 hover:bg-slate-900 hover:text-slate-200'
              }`}
            >
              <ShieldAlert className="h-3.5 w-3.5" />
              Fleet Command Center
            </Link>
          )}
        </nav>
      </div>

      <div className="flex items-center gap-3">
        {user ? (
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900 px-2.5 py-1 text-xs">
              <span className="font-medium text-slate-200">{user.name}</span>
              <span className="rounded bg-indigo-500/20 px-1.5 py-0.5 text-[10px] font-semibold uppercase text-indigo-300">
                {user.role}
              </span>
            </div>
            <button
              type="button"
              onClick={logout}
              className="flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900 px-2.5 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-slate-700 hover:bg-slate-800 hover:text-white"
            >
              <LogOut className="h-3.5 w-3.5" />
              Sign Out
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <Link
              href="/login"
              className="flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-slate-700 hover:bg-slate-800 hover:text-white"
            >
              <LogIn className="h-3.5 w-3.5" />
              Sign In
            </Link>
            <Link
              href="/register"
              className="flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-indigo-500"
            >
              <UserPlus className="h-3.5 w-3.5" />
              Sign Up
            </Link>
          </div>
        )}

        <div
          className={`flex items-center gap-2 rounded-full border px-3 py-1 text-[11px] font-medium ${statusColor}`}
        >
          <span className={`h-2 w-2 rounded-full ${dotColor}`} />
          <Radio className="h-3 w-3" />
          <span>
            {wsStatus === 'CONNECTED'
              ? 'WS Live'
              : backendReachable
              ? `WS ${wsStatus}`
              : 'Simulation Telemetry'}
          </span>
        </div>
      </div>
    </header>
  );
}
