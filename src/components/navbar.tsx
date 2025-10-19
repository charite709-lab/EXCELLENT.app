"use client";

import Link from "next/link";
import { useSession, signIn, signOut } from "next-auth/react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";

export function NavBar() {
  const { data: session, status } = useSession();
  const user = session?.user;

  return (
    <nav className="border-b bg-background">
      <div className="container flex h-14 items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/" className="font-semibold">
            App
          </Link>
          <Link href="/dashboard" className="text-sm text-muted-foreground hover:text-foreground">
            Dashboard
          </Link>
        </div>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          {status === "loading" ? null : user ? (
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-2 pr-2">
                {user.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={user.image} alt={user.name ?? "User"} className="h-8 w-8 rounded-full" />
                ) : (
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-secondary text-xs uppercase">
                    {user.name?.[0] ?? "U"}
                  </div>
                )}
                <span className="hidden text-sm sm:inline">{user.name ?? user.email}</span>
              </div>
              <Button variant="outline" onClick={() => signOut({ callbackUrl: "/" })}>
                Sign out
              </Button>
            </div>
          ) : (
            <Button onClick={() => signIn("google", { callbackUrl: "/dashboard" })}>Sign in</Button>
          )}
        </div>
      </div>
    </nav>
  );
}
