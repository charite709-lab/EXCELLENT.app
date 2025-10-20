import Link from "next/link";

export default function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t py-8">
      <div className="container flex items-center justify-between text-sm text-muted-foreground">
        <p>© {year} Minimal Next.js</p>
        <nav className="flex gap-4">
          <Link href="/" className="hover:text-foreground">Home</Link>
        </nav>
      </div>
    </footer>
  );
}
