import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  return (
    <div className="mx-auto max-w-2xl">
      <Card>
        <CardHeader>
          <CardTitle>Welcome</CardTitle>
          <CardDescription>
            This is a minimal Next.js 14 starter with Tailwind, shadcn/ui, Prisma, Supabase, and NextAuth (Google).
          </CardDescription>
        </CardHeader>
        <CardContent className="flex items-center gap-4">
          <Link href="/signin">
            <Button>Sign in with Google</Button>
          </Link>
          <Link href="/dashboard">
            <Button variant="secondary">Go to dashboard</Button>
          </Link>
        </CardContent>
      </Card>
    </div>
  );
}
