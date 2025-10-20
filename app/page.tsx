export default function HomePage() {
  return (
    <div className="space-y-16">
      <section className="text-center">
        <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
          Minimal Next.js + Tailwind Starter
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
          A clean slate to start building. App Router, TypeScript, Tailwind CSS, and a light/dark theme toggle.
        </p>
        <div className="mt-8 flex items-center justify-center gap-4">
          <a
            href="https://nextjs.org/docs"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center rounded-md bg-primary px-5 py-3 text-sm font-medium text-primary-foreground shadow transition-colors hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
          >
            Read the docs
          </a>
          <a
            href="https://vercel.com/new"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center rounded-md border px-5 py-3 text-sm font-medium hover:bg-accent hover:text-accent-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
          >
            Deploy to Vercel
          </a>
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-3">
        <div className="rounded-lg border bg-card p-6 text-card-foreground">
          <h3 className="text-lg font-semibold">Next.js 14</h3>
          <p className="mt-2 text-sm text-muted-foreground">App Router with file-based routing and metadata.</p>
        </div>
        <div className="rounded-lg border bg-card p-6 text-card-foreground">
          <h3 className="text-lg font-semibold">Tailwind CSS</h3>
          <p className="mt-2 text-sm text-muted-foreground">Utility-first styling with sensible defaults.</p>
        </div>
        <div className="rounded-lg border bg-card p-6 text-card-foreground">
          <h3 className="text-lg font-semibold">Light/Dark Mode</h3>
          <p className="mt-2 text-sm text-muted-foreground">Toggle theme via next-themes in the header.</p>
        </div>
      </section>
    </div>
  );
}
