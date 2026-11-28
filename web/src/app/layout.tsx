import type { Metadata } from 'next';
import { Providers } from '@/components/Providers';
import './globals.css';

export const metadata: Metadata = {
  title: 'Veloce AI Mobility | Rider Booking & Fleet Command Center',
  description:
    'Enterprise event-driven ride-hailing platform with real-time geospatial telemetry, dynamic H3 surge pricing, and autonomous AI operations.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-[#0a0d14] text-slate-100 antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
