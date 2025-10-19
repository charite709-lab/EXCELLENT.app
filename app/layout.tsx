import './globals.css';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ThemeProvider } from '@/components/theme/theme-provider';
import { ThemeToggle } from '@/components/theme/theme-toggle';
import { getServerAuthSession } from '@/lib/auth';
import { Button } from '@/components/ui/button';

export const metadata: Metadata = {
  title: 'Next.js Google Auth + Theming',
  description: 'Bootstrap project with NextAuth, Prisma, Tailwind, shadcn/ui, and theming.',
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const session = await getServerAuthSession();
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider>
          <header className="border-b">
            <div className="container mx-auto flex items-center justify-between p-4">
              <Link href="/" className="text-lg font-semibold">
                Next.js Auth + Theme
              </Link>
              <div className="flex items-center gap-2">
                <ThemeToggle />
                {session?.user ? (
                  <form action="/api/auth/signout" method="post">
                    <Button type="submit" variant="outline">Sign out</Button>
                  </form>
                ) : (
                  <Link href="/api/auth/signin">
                    <Button>Sign in with Google</Button>
                  </Link>
                )}
              </div>
            </div>
          </header>
          <main className="container mx-auto p-4 min-h-[calc(100vh-56px)]">{children}</main>
          <footer className="border-t">
            <div className="container mx-auto p-4 text-sm text-muted-foreground">
              Built with Next.js 14, NextAuth, Prisma, Tailwind, and shadcn/ui.
            </div>
          </footer>
        </ThemeProvider>
      </body>
    </html>
  );
}
