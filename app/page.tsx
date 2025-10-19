import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function HomePage() {
  return (
    <div className="mx-auto max-w-2xl">
      <Card>
        <CardHeader>
          <CardTitle>Welcome</CardTitle>
          <CardDescription>
            This is a bootstrap Next.js app with Google authentication and light/dark theming.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="mb-4">
            Use the theme toggle in the header to switch themes, and sign in with your Google
            account.
          </p>
          <p>
            Visit your <Link className="underline" href="/dashboard">dashboard</Link> (protected)
            .
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
