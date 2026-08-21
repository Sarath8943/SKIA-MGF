import { Dumbbell, Target, Users, Snowflake, ShieldCheck } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { BRAND } from '@/lib/brand';

const VALUES = [
  {
    icon: Users,
    title: 'Experienced Ladies Trainers',
    text: 'Learn from certified women trainers who understand your body and your goals.',
  },
  {
    icon: Snowflake,
    title: 'Fully Air-Conditioned',
    text: 'Train in comfort with our fully air-conditioned facility designed for your wellbeing.',
  },
  {
    icon: ShieldCheck,
    title: 'Safe & Comfortable',
    text: 'A secure, women-only space where you can focus entirely on becoming your best self.',
  },
];

export default function About() {
  const { ref, inView } = useScrollReveal<HTMLDivElement>({ threshold: 0.15 });

  return (
    <section id="about" className="relative overflow-hidden bg-ink-900 section-pad">
      <div className="grid-bg pointer-events-none absolute inset-0 opacity-20" />
      <div className="container-x relative">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <SectionHeading
            eyebrow={`About ${BRAND.name}`}
            title={
              <>
                MORE THAN A <span className="text-neon">WORKOUT</span>
              </>
            }
            subtitle="SKIA MGF Ladies Gym is Tirur's trusted destination for women's fitness — a safe, comfortable, fully air-conditioned space built exclusively for ladies."
            align="left"
          />

          <div
            ref={ref}
            className="rounded-2xl border border-ink-700 bg-ink-950/70 p-6 sm:p-8"
            style={{
              transform: inView ? 'translateY(0)' : 'translateY(30px)',
              opacity: inView ? 1 : 0,
              transition: 'all 0.7s cubic-bezier(0.16,1,0.3,1)',
            }}
          >
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-neon text-ink-950">
                <Dumbbell className="h-6 w-6" strokeWidth={2.5} />
              </div>
              <div>
                <p className="text-base leading-relaxed text-ink-200 sm:text-lg">
                  Your journey to fitness starts here. We combine experienced ladies trainers, a
                  welcoming community, and a safe environment to make every session count.
                </p>
                <p className="mt-4 text-sm leading-relaxed text-ink-400">
                  {BRAND.motto} Join today and become the best version of yourself.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-3">
          {VALUES.map((value, index) => {
            const Icon = value.icon;
            return (
              <div
                key={value.title}
                className="group rounded-2xl border border-ink-700 bg-ink-800/60 p-5 transition-all duration-300 hover:border-neon/40 hover:bg-ink-800"
                style={{ transitionDelay: `${index * 80}ms` }}
              >
                <Icon className="h-6 w-6 text-neon transition-transform duration-300 group-hover:scale-110" />
                <h3 className="mt-4 heading-text text-lg font-semibold text-ink-100">{value.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-300">{value.text}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
