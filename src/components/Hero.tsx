import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Play, Sparkles, Snowflake, Heart } from 'lucide-react';
import { useParallax } from '@/hooks/useScrollReveal';

const HERO_IMG =
  'https://images.pexels.com/photos/2294400/pexels-photo-2294400.jpeg?auto=compress&cs=tinysrgb&w=1600';

const STATS = [
  { icon: Sparkles, value: '100%', label: 'Ladies Only' },
  { icon: Snowflake, value: 'AC', label: 'Fully Air-Conditioned' },
  { icon: Heart, value: '6:30', label: 'AM – 7:30 PM' },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
};
const item = {
  hidden: { y: 40, opacity: 0 },
  show: { y: 0, opacity: 1, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const } },
};

export default function Hero() {
  const bgRef = useParallax<HTMLDivElement>(0.4);
  const navigate = useNavigate();

  return (
    <section id="home" className="relative min-h-screen overflow-hidden bg-ink-950">
      {/* Background image with parallax */}
      <div
        ref={bgRef}
        className="absolute inset-0 bg-cover bg-center will-change-transform"
        style={{ backgroundImage: `url(${HERO_IMG})` }}
      />
      {/* Dark gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-ink-950 via-ink-950/85 to-ink-950/30" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-transparent to-ink-950/40" />
      <div className="grid-bg pointer-events-none absolute inset-0 opacity-30" />

      {/* Content */}
      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-4 pb-28 pt-24 sm:px-8 sm:pb-32 lg:px-12">
        <motion.div className="max-w-3xl" variants={container} initial="hidden" animate="show">
          <motion.span className="eyebrow" variants={item}>
            <span className="h-px w-8 bg-neon" />
            Tirur's Trusted Destination for Women's Fitness
          </motion.span>

          <motion.h1
            className="mt-5 display-text text-6xl leading-[0.88] text-ink-100 sm:text-7xl md:text-8xl lg:text-[8rem]"
            variants={item}
          >
            SKIA <span className="text-neon">MGF</span>
            <br />
            LADIES <span className="text-neon">GYM</span>
          </motion.h1>

          <motion.p
            className="mt-6 max-w-xl text-lg leading-relaxed text-ink-200"
            variants={item}
          >
            Your journey to fitness starts here. Train with experienced ladies trainers in a safe,
            fully air-conditioned environment built exclusively for women.
          </motion.p>

          <motion.div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:gap-4" variants={item}>
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => navigate('/contact')}
              className="btn-primary group w-full sm:w-auto"
            >
              Join Today
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => navigate('/contact')}
              className="btn-ghost group w-full sm:w-auto"
            >
              <Play className="h-4 w-4 text-neon" fill="currentColor" />
              Book a Free Trial
            </motion.button>
          </motion.div>

          {/* Stats */}
          <div className="mt-12 grid max-w-2xl grid-cols-1 gap-4 min-[420px]:grid-cols-3 sm:mt-14 sm:gap-8">
            {STATS.map((s, i) => (
              <motion.div
                key={s.label}
                className="border-l-2 border-neon/40 pl-4 min-[420px]:pl-3"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.7, delay: 0.8 + i * 0.15, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="flex items-center gap-2">
                  <s.icon className="h-5 w-5 text-neon" />
                  <span className="display-text text-3xl text-ink-100 sm:text-4xl">{s.value}</span>
                </div>
                <p className="mt-1 text-xs uppercase tracking-wide text-ink-400">{s.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Marquee strip at bottom */}
      <div className="absolute bottom-0 left-0 right-0 z-10 border-y border-ink-800 bg-ink-950/80 py-3 backdrop-blur-sm">
        <div className="marquee-track">
          {[...Array(2)].map((_, k) => (
            <div key={k} className="flex items-center">
              {[
                'LADIES ONLY',
                'AIR-CONDITIONED',
                'EXPERIENCED TRAINERS',
                'SAFE ENVIRONMENT',
                'TIRUR',
                'STRONG WOMEN',
                'HEALTHY LIVES',
                'CONFIDENT FUTURES',
              ].map((w) => (
                <span key={w + k} className="flex items-center">
                  <span className="display-text px-6 text-2xl tracking-wider text-ink-300">{w}</span>
                  <span className="text-neon">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
