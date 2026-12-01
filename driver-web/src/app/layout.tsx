import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Veloce Driver · Partner Console',
  description: 'Real-time driver dispatch, corridor map, and trip execution console',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link
          rel="stylesheet"
          href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"
          crossOrigin=""
        />
      </head>
      <body className="min-h-screen bg-[#0a0d14] text-slate-100 antialiased">
        {children}
      </body>
    </html>
  );
}
