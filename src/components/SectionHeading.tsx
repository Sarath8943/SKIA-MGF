import type { ReactNode } from 'react';
import { useScrollReveal } from '@/hooks/useScrollReveal';

interface Props {
  eyebrow: string;
  title: ReactNode;
  subtitle?: string;
  align?: 'left' | 'center';
}

export default function SectionHeading({ eyebrow, title, subtitle, align = 'center' }: Props) {
  const { ref, inView } = useScrollReveal<HTMLDivElement>({ threshold: 0.3 });
  return (
    <div
      ref={ref}
      className={`max-w-2xl ${align === 'center' ? 'mx-auto text-center' : ''}`}
      style={{
        transform: inView ? 'translateY(0)' : 'translateY(30px)',
        opacity: inView ? 1 : 0,
        transition: 'all 0.7s cubic-bezier(0.16,1,0.3,1)',
      }}
    >
      <span className="eyebrow">
        <span className="h-px w-7 bg-neon" />
        {eyebrow}
      </span>
      <h2 className="mt-3 display-text text-4xl text-ink-100 sm:text-5xl md:text-6xl">{title}</h2>
      {subtitle && (
        <p className="mt-4 text-base leading-relaxed text-ink-300 sm:text-lg">{subtitle}</p>
      )}
    </div>
  );
}
