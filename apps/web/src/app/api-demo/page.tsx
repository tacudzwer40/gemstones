import Link from "next/link";

export default function ApiDemoPage() {
  return (
    <main className="min-h-screen bg-obsidian px-6 py-24 text-ivory">
      <div className="mx-auto flex max-w-4xl flex-col gap-6 rounded-[2rem] border border-gold/20 bg-black/30 p-10">
        <p className="text-sm uppercase tracking-[0.35em] text-gold">API integration</p>
        <h1 className="text-4xl font-semibold sm:text-5xl">Ready for headless auth and portfolio data.</h1>
        <p className="max-w-2xl text-lg text-ivory-dim">
          The Next.js frontend is prepared to consume the NestJS API with a clear endpoint contract and shared types.
        </p>
        <div className="flex flex-wrap gap-4">
          <Link href="/admin" className="rounded-full bg-gold px-5 py-3 font-medium text-obsidian transition hover:bg-gold-light">Open admin</Link>
          <a href="http://localhost:3001/docs" className="rounded-full border border-white/10 px-5 py-3 font-medium text-ivory transition hover:border-gold/40 hover:text-gold">Open Swagger</a>
        </div>
      </div>
    </main>
  );
}
