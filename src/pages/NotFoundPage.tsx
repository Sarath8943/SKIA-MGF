import { Link } from 'react-router-dom';
import { Dumbbell } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-ink-950">
      <div className="grid-bg pointer-events-none absolute inset-0 opacity-30" />
      <div className="relative z-10 px-6 text-center">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-neon text-ink-950">
          <Dumbbell className="h-8 w-8" strokeWidth={2.5} />
        </div>
        <h1 className="display-text text-7xl text-ink-100 sm:text-8xl">404</h1>
        <p className="mt-4 text-lg text-ink-300">This page doesn't exist.</p>
        <Link to="/" className="btn-primary mt-8 inline-flex">
          Back to Home
        </Link>
      </div>
    </section>
  );
}
