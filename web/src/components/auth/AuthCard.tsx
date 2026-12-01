'use client';

import React from 'react';
import Link from 'next/link';
import { Car } from 'lucide-react';

interface AuthCardProps {
  title: string;
  subtitle: string;
  badge?: string;
  children: React.ReactNode;
  footer: React.ReactNode;
}

export function AuthCard({ title, subtitle, badge, children, footer }: AuthCardProps) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-950 px-4 py-12 text-slate-100">
      <Link href="/" className="mb-8 flex items-center gap-2.5">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-lg shadow-indigo-600/30">
          <Car className="h-5 w-5" />
        </div>
        <div className="leading-tight">
          <span className="text-lg font-bold tracking-tight text-white">Veloce</span>
          <span className="ml-2 rounded bg-indigo-500/20 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-indigo-300">
            AI Mobility
          </span>
        </div>
      </Link>

      <div className="w-full max-w-md rounded-2xl border border-slate-800 bg-slate-900/90 p-7 shadow-2xl">
        <div className="mb-6">
          {badge && (
            <span className="mb-2 inline-block rounded-full border border-indigo-500/30 bg-indigo-500/10 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-indigo-300">
              {badge}
            </span>
          )}
          <h1 className="text-xl font-bold text-white">{title}</h1>
          <p className="mt-1 text-sm text-slate-400">{subtitle}</p>
        </div>

        {children}

        <div className="mt-6 border-t border-slate-800 pt-5 text-center text-sm text-slate-400">
          {footer}
        </div>
      </div>
    </div>
  );
}
