import type { Metadata } from 'next';
import { ErrorBoundary } from '@sentry/nextjs';

export const metadata: Metadata = {
  title: 'Next.js + Sentry Foundation',
  description: 'Milestone 0.4 CI pipeline and Sentry observability foundation',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <ErrorBoundary fallback={<p>Something went wrong</p>}>{children}</ErrorBoundary>
      </body>
    </html>
  );
}
