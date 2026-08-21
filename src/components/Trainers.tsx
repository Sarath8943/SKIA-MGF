import { useState } from 'react';
import { Instagram, Facebook, Dumbbell, Award, Clock } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { useScrollReveal } from '@/hooks/useScrollReveal';

const TRAINERS = [
  {
    name: 'Fathima R',
    role: 'Head Fitness Trainer',
    spec: 'Strength & Weight Training',
    exp: '8+ years',
    img: 'https://images.pexels.com/photos/20649585/pexels-photo-20649585.jpeg?auto=compress&cs=tinysrgb&w=800',
    bio: 'Certified personal trainer specializing in women\'s strength and weight training. Fathima has helped hundreds of ladies in Tirur achieve their fitness goals with personalized programs.',
  },
  {
    name: 'Lakshmi K',
    role: 'Cardio & Zumba Instructor',
    spec: 'Zumba & Cardio Dance',
    exp: '6+ years',
    img: 'https://images.pexels.com/photos/6739935/pexels-photo-6739935.jpeg?auto=compress&cs=tinysrgb&w=800',
    bio: 'Licensed Zumba instructor with a passion for making fitness fun. Lakshmi brings infectious energy to every class and makes cardio feel like a celebration.',
  },
  {
    name: 'Sana Parveen',
    role: 'Yoga & Mobility Coach',
    spec: 'Yoga, Mobility & Flexibility',
    exp: '7+ years',
    img: 'https://images.pexels.com/photos/31245340/pexels-photo-31245340.jpeg?auto=compress&cs=tinysrgb&w=800',
    bio: 'RYT-certified yoga instructor helping women move pain-free and build sustainable flexibility. Sana\'s classes are calm, restorative, and deeply rewarding.',
  },
  {
    name: 'Anjana Das',
    role: 'Weight Loss Specialist',
    spec: 'Fat Loss & Body Toning',
    exp: '5+ years',
    img: 'https://images.pexels.com/photos/6739120/pexels-photo-6739120.jpeg?auto=compress&cs=tinysrgb&w=800',
    bio: 'Specialist in women\'s fat loss and body toning programs. Anjana designs practical, sustainable plans that fit busy lifestyles and deliver real results.',
  },
];

export default function Trainers() {
  return (
    <section id="trainers" className="relative overflow-hidden bg-ink-900 section-pad">
      <div className="grid-bg pointer-events-none absolute inset-0 opacity-20" />
      <div className="container-x relative">
        <SectionHeading
          eyebrow="Meet the Trainers"
          title={
            <>
              EXPERIENCED <span className="text-neon">LADIES</span> TRAINERS
            </>
          }
          subtitle="Certified women trainers who understand your body and your goals. Tap any card to read their story."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {TRAINERS.map((t, i) => (
            <TrainerCard key={t.name} trainer={t} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function TrainerCard({ trainer, index }: { trainer: (typeof TRAINERS)[number]; index: number }) {
  const { ref, inView } = useScrollReveal<HTMLDivElement>({ threshold: 0.15 });
  const [flipped, setFlipped] = useState(false);

  return (
    <div
      ref={ref}
      className="group relative h-[420px] cursor-pointer overflow-hidden rounded-2xl border border-ink-700 bg-ink-800"
      onClick={() => setFlipped((f) => !f)}
      style={{
        transform: inView ? 'translateY(0)' : 'translateY(40px)',
        opacity: inView ? 1 : 0,
        transition: `all 0.7s cubic-bezier(0.16,1,0.3,1) ${index * 0.1}s`,
      }}
    >
      {/* Front */}
      <div
        className={`absolute inset-0 transition-opacity duration-500 ${
          flipped ? 'opacity-0' : 'opacity-100 group-hover:opacity-0'
        }`}
      >
        <img
          src={trainer.img}
          alt={trainer.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/30 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-5">
          <span className="text-xs font-bold uppercase tracking-wide text-neon">{trainer.role}</span>
          <h4 className="mt-1 display-text text-2xl text-ink-100">{trainer.name}</h4>
          <div className="mt-2 flex items-center gap-3 text-xs text-ink-300">
            <span className="flex items-center gap-1">
              <Award className="h-3.5 w-3.5 text-neon" />
              {trainer.exp}
            </span>
          </div>
        </div>
      </div>

      {/* Back (revealed on hover or tap) */}
      <div
        className={`absolute inset-0 flex flex-col justify-between bg-ink-950 p-6 transition-opacity duration-500 ${
          flipped ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
        }`}
      >
        <div>
          <div className="flex items-center gap-2">
            <Dumbbell className="h-5 w-5 text-neon" />
            <h4 className="display-text text-2xl text-ink-100">{trainer.name}</h4>
          </div>
          <p className="mt-1 text-xs font-bold uppercase tracking-wide text-neon">{trainer.spec}</p>
          <p className="mt-4 text-sm leading-relaxed text-ink-200">{trainer.bio}</p>
          <div className="mt-4 flex items-center gap-2 text-xs text-ink-400">
            <Clock className="h-3.5 w-3.5 text-neon" />
            {trainer.exp} experience
          </div>
        </div>
        <div className="flex gap-3">
          {[Instagram, Facebook].map((Icon, i) => (
            <a
              key={i}
              href="#"
              onClick={(e) => e.stopPropagation()}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-ink-600 text-ink-300 transition-all hover:border-neon hover:text-neon"
              aria-label="social"
            >
              <Icon className="h-4 w-4" />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
