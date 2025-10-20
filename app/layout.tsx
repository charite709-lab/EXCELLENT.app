import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/theme/theme-provider";
import SiteHeader from "@/components/site/header";
import SiteFooter from "@/components/site/footer";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: "Minimal Next.js Starter",
    template: "%s | Minimal Next.js Starter"
  },
  description: "A minimal Next.js 14 + Tailwind starter with light/dark mode.",
  applicationName: "Minimal Next.js Starter",
  metadataBase: new URL("http://localhost:3000"),
  openGraph: {
    title: "Minimal Next.js Starter",
    description: "A minimal Next.js 14 + Tailwind starter with light/dark mode.",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Minimal Next.js Starter",
    description: "A minimal Next.js 14 + Tailwind starter with light/dark mode."
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <SiteHeader />
          <main className="container py-12">{children}</main>
          <SiteFooter />
        </ThemeProvider>
      </body>
    </html>
  );
}
