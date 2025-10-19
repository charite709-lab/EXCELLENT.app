import type { Metadata } from "next";
import "./globals.css";
import React from "react";
import { ThemeProvider } from "@/providers/theme-provider";
import { AuthProvider } from "@/providers/session-provider";
import { NavBar } from "@/components/navbar";

export const metadata: Metadata = {
  title: "Next.js App",
  description: "Bootstrap MVP with NextAuth, Prisma, Supabase, Tailwind, shadcn/ui",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <AuthProvider>
          <ThemeProvider>
            <NavBar />
            <main className="container py-8">{children}</main>
          </ThemeProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
