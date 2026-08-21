import { Dumbbell } from 'lucide-react';

export default function Preloader() {
  return (
    <div
      id="preloader"
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-ink-950"
    >
      <div className="relative flex h-24 w-24 items-center justify-center">
        <div className="absolute inset-0 rounded-full border-2 border-ink-700" />
        <div className="absolute inset-0 animate-spin rounded-full border-2 border-transparent border-t-neon border-r-blood-500" />
        <Dumbbell className="h-9 w-9 text-neon" strokeWidth={2.5} />
      </div>
      <p className="mt-6 display-text text-2xl tracking-wider-2 text-ink-100">
        SKIA <span className="text-neon">MGF</span>
      </p>
      <p className="mt-1 text-[10px] uppercase tracking-wider-2 text-ink-400">Ladies Gym · Tirur</p>
    </div>
  );
}
