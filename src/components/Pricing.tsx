import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Check, Star, Crown, Zap } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { useScrollReveal } from '@/hooks/useScrollReveal';

const PLANS = [
  {
    name: 'Basic',
    icon: Zap,
    price: '800',
    period: '/month',
    tagline: 'Perfect to get started',
    features: [
      'Full gym floor access',
      '2 group classes / week',
      'Locker room access',
      'Fitness assessment',
      'Morning & evening slots',
    ],
    highlighted: false,
  },
  {
    name: 'Standard',
    icon: Star,
    price: '1,200',
    period: '/month',
    tagline: 'Most popular choice',
    features: [
      'Unlimited gym floor access',
      'Unlimited group classes',
      'Personal trainer (2 sessions/mo)',
      'Nutrition guidance',
      'Zumba & yoga included',
      'Guest pass (1/month)',
    ],
    highlighted: true,
  },
  {
    name: 'Premium',
    icon: Crown,
    price: '1,800',
    period: '/month',
    tagline: 'For serious results',
    features: [
      'Everything in Standard',
      'Unlimited personal training',
      'Custom diet plan',
      'Body composition tracking',
      'Priority class booking',
      'Bring a friend anytime',
    ],
    highlighted: false,
  },
];

export default function Pricing() {
  const navigate = useNavigate();
  return (
    <section id="pricing" className="relative overflow-hidden bg-ink-900 section-pad">
      <div className="grid-bg pointer-events-none absolute inset-0 opacity-20" />
      <div className="container-x relative">
        <SectionHeading
          eyebrow="Membership Plans"
          title={
            <>
              CHOOSE YOUR <span className="text-neon">POWER</span> PLAN
            </>
          }
          subtitle="No hidden fees, no long-term lock-in. Cancel anytime. Every plan includes a free 7-day trial."
        />

        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {PLANS.map((plan, i) => (
            <PricingCard key={plan.name} plan={plan} index={i} />
          ))}
        </div>

        <p className="mt-10 text-center text-sm text-ink-400">
          All plans include a complimentary fitness assessment.{' '}
          <button
            onClick={() => navigate('/contact')}
            className="font-semibold text-neon hover:underline"
          >
            Talk to our team →
          </button>
        </p>
      </div>
    </section>
  );
}

function PricingCard({ plan, index }: { plan: (typeof PLANS)[number]; index: number }) {
  const { ref, inView } = useScrollReveal<HTMLDivElement>({ threshold: 0.2 });
  const navigate = useNavigate();
  const Icon = plan.icon;

  return (
    <motion.div
      ref={ref}
      whileHover={{ y: plan.highlighted ? -8 : -6, scale: plan.highlighted ? 1.05 : 1.02 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className={`card-base group relative flex flex-col p-7 ${
        plan.highlighted
          ? 'border-neon bg-ink-800 lg:-translate-y-4 shadow-[0_0_40px_rgba(255,230,0,0.15)]'
          : 'hover:border-ink-500'
      }`}
      style={{
        transform: inView ? 'translateY(0)' : 'translateY(50px)',
        opacity: inView ? 1 : 0,
        transition: `all 0.7s cubic-bezier(0.16,1,0.3,1) ${index * 0.12}s`,
      }}
    >
      {plan.highlighted && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-neon px-4 py-1 text-[10px] font-bold uppercase tracking-wider-2 text-ink-950">
          Best Value
        </span>
      )}

      <div className="flex items-center justify-between">
        <div
          className={`flex h-12 w-12 items-center justify-center rounded-xl ${
            plan.highlighted ? 'bg-neon text-ink-950' : 'bg-ink-700 text-neon'
          } transition-transform duration-300 group-hover:scale-110`}
        >
          <Icon className="h-6 w-6" strokeWidth={2} />
        </div>
        <span className="text-xs uppercase tracking-wide text-ink-400">{plan.tagline}</span>
      </div>

      <h3 className="mt-5 display-text text-4xl text-ink-100">{plan.name}</h3>

      <div className="mt-3 flex items-baseline gap-1">
        <span className="text-2xl text-ink-300">&#8377;</span>
        <span className="display-text text-6xl text-ink-100">{plan.price}</span>
        <span className="text-sm text-ink-400">{plan.period}</span>
      </div>

      <ul className="mt-7 flex-1 space-y-3.5">
        {plan.features.map((f) => (
          <li key={f} className="flex items-start gap-3 text-sm text-ink-200">
            <span
              className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                plan.highlighted ? 'bg-neon/20 text-neon' : 'bg-ink-700 text-neon'
              }`}
            >
              <Check className="h-3 w-3" strokeWidth={3} />
            </span>
            {f}
          </li>
        ))}
      </ul>

      <button
        className={`mt-8 w-full ${plan.highlighted ? 'btn-primary' : 'btn-ghost'}`}
        onClick={() => navigate('/contact')}
      >
        Get {plan.name}
      </button>
    </motion.div>
  );
}
