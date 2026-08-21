import { Heart, Droplet, Moon, Apple, Activity, Brain } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { useScrollReveal } from '@/hooks/useScrollReveal';

const TIPS = [
  {
    icon: Droplet,
    title: 'Hydrate Like an Athlete',
    text: 'Drink 500ml of water 30 minutes before training. Dehydration drops performance by up to 25% — sip throughout, not just after.',
    tag: 'Recovery',
  },
  {
    icon: Apple,
    title: 'Protein Every Meal',
    text: 'Aim for 1.6–2.2g of protein per kg of bodyweight daily, spread across 4 meals. It drives muscle repair and keeps you full.',
    tag: 'Nutrition',
  },
  {
    icon: Moon,
    title: 'Sleep is Training Too',
    text: 'Muscle grows during deep sleep, not in the gym. Target 7–9 hours — your recovery, hormones, and results depend on it.',
    tag: 'Recovery',
  },
  {
    icon: Activity,
    title: 'Progressive Overload',
    text: 'Add weight, reps, or sets every week. Small jumps compound into massive gains over a year. Track everything.',
    tag: 'Training',
  },
  {
    icon: Brain,
    title: 'Mind-Muscle Connection',
    text: 'Slow down your reps and feel the target muscle working. Tension, not just load, is what builds a physique.',
    tag: 'Training',
  },
  {
    icon: Heart,
    title: 'Don\'t Skip Mobility',
    text: 'Five minutes of mobility daily prevents 90% of injuries. Tight hips and shoulders will eventually limit every lift.',
    tag: 'Recovery',
  },
];

export default function FitnessTips() {
  return (
    <section id="tips" className="relative overflow-hidden bg-ink-950 section-pad">
      <div className="container-x">
        <SectionHeading
          eyebrow="Fitness Tips"
          title={
            <>
              KNOWLEDGE IS <span className="text-neon">POWER</span>
            </>
          }
          subtitle="Short, actionable advice from our coaching team — apply these and watch your results compound."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {TIPS.map((tip, i) => (
            <TipCard key={tip.title} tip={tip} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function TipCard({ tip, index }: { tip: (typeof TIPS)[number]; index: number }) {
  const { ref, inView } = useScrollReveal<HTMLDivElement>({ threshold: 0.1 });
  const Icon = tip.icon;

  return (
    <article
      ref={ref}
      className="group relative overflow-hidden rounded-2xl border border-ink-700 bg-ink-900 p-6 transition-all duration-400 hover:border-neon/40"
      style={{
        transform: inView ? 'translateY(0)' : 'translateY(30px)',
        opacity: inView ? 1 : 0,
        transition: `all 0.6s cubic-bezier(0.16,1,0.3,1) ${index * 0.08}s`,
      }}
    >
      <div className="flex items-center justify-between">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-ink-800 text-neon transition-all duration-300 group-hover:bg-neon group-hover:text-ink-950">
          <Icon className="h-6 w-6" strokeWidth={2} />
        </div>
        <span className="rounded-full border border-ink-600 px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-ink-300">
          {tip.tag}
        </span>
      </div>
      <h4 className="mt-5 heading-text text-lg font-semibold text-ink-100">{tip.title}</h4>
      <p className="mt-2 text-sm leading-relaxed text-ink-300">{tip.text}</p>
      <span className="pointer-events-none absolute -bottom-2 -right-2 display-text text-7xl text-ink-800/50 transition-colors duration-300 group-hover:text-neon/10">
        0{index + 1}
      </span>
    </article>
  );
}
