import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Milestone 0.5 Demo',
  description: 'Next.js app with Vercel deployment and health check'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
