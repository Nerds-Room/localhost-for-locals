import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'localhost for locals | Open Student & Hackathon Project Directory',
  description:
    'Built on localhost by local builders, open to the world. Discover MIT & Apache-2.0 hackathon projects, live demos, and open-source teams.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased selection:bg-blue-500/30">{children}</body>
    </html>
  );
}
