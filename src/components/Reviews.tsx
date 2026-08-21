import { useEffect, useState, useCallback } from 'react';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import SectionHeading from './SectionHeading';

const REVIEWS = [
  {
    name: 'Reshma S',
    role: 'Member since 2023',
    rating: 5,
    text: "SKIA MGF is the best thing that happened to my fitness journey. As a woman, I always felt uncomfortable at mixed gyms. Here I feel safe, supported, and motivated. The trainers are amazing!",
    avatar: 'https://images.pexels.com/photos/16869444/pexels-photo-16869444.jpeg?auto=compress&cs=tinysrgb&w=200',
  },
  {
    name: 'Aisha M',
    role: 'Lost 12kg in 5 months',
    rating: 5,
    text: "The ladies-only environment made all the difference for me. Fathima trainer built a plan that fit my schedule and I actually enjoyed following. I've never felt stronger or more confident.",
    avatar: 'https://images.pexels.com/photos/7665704/pexels-photo-7665704.jpeg?auto=compress&cs=tinysrgb&w=200',
  },
  {
    name: 'Sneha R',
    role: 'Zumba & Yoga regular',
    rating: 5,
    text: "Lakshmi's Zumba classes are the highlight of my week! So much fun and a great workout. The gym is fully air-conditioned and always clean. Best ladies gym in Tirur, no doubt.",
    avatar: 'https://images.pexels.com/photos/35367077/pexels-photo-35367077.jpeg?auto=compress&cs=tinysrgb&w=200',
  },
  {
    name: 'Divya Nair',
    role: 'Member since 2022',
    rating: 5,
    text: "I was nervous about joining a gym, but the trainers here made me feel so comfortable from day one. The atmosphere is welcoming and the other members are so supportive. Highly recommend!",
    avatar: 'https://images.pexels.com/photos/14566062/pexels-photo-14566062.jpeg?auto=compress&cs=tinysrgb&w=200',
  },
  {
    name: 'Hiba Fathima',
    role: 'Strength training member',
    rating: 5,
    text: "The experienced ladies trainers really know what they're doing. My strength has improved so much in just 6 months. The safe and comfortable environment keeps me coming back every day.",
    avatar: 'https://images.pexels.com/photos/1820559/pexels-photo-1820559.jpeg?auto=compress&cs=tinysrgb&w=200',
  },
];

export default function Reviews() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  const next = useCallback(() => setCurrent((c) => (c + 1) % REVIEWS.length), []);
  const prev = () => setCurrent((c) => (c - 1 + REVIEWS.length) % REVIEWS.length);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(next, 5000);
    return () => clearInterval(t);
  }, [paused, next]);

  return (
    <section
      id="reviews"
      className="relative overflow-hidden bg-ink-950 section-pad"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="pointer-events-none absolute -left-20 top-1/3 h-72 w-72 rounded-full bg-blood-600/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 bottom-1/4 h-72 w-72 rounded-full bg-neon/10 blur-3xl" />

      <div className="container-x relative">
        <SectionHeading
          eyebrow="Member Stories"
          title={
            <>
              REAL WOMEN. <span className="text-neon">REAL RESULTS.</span>
            </>
          }
          subtitle="Hear from the ladies who train at SKIA MGF every week and transformed their lives."
        />

        <div className="relative mx-auto mt-14 max-w-3xl">
          <Quote className="absolute -left-2 -top-6 h-16 w-16 text-neon/10 sm:-left-6" />

          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
              style={{ transform: `translateX(-${current * 100}%)` }}
            >
              {REVIEWS.map((r) => (
                <div key={r.name} className="w-full shrink-0 px-1">
                  <div className="card-base p-8 text-center sm:p-10">
                    <div className="mx-auto flex justify-center gap-1">
                      {[...Array(r.rating)].map((_, i) => (
                        <Star
                          key={i}
                          className="h-5 w-5 text-neon"
                          fill="currentColor"
                          strokeWidth={0}
                        />
                      ))}
                    </div>
                    <p className="mt-6 text-lg leading-relaxed text-ink-100 sm:text-xl">"{r.text}"</p>
                    <div className="mt-8 flex items-center justify-center gap-4">
                      <img
                        src={r.avatar}
                        alt={r.name}
                        loading="lazy"
                        className="h-14 w-14 rounded-full object-cover ring-2 ring-neon/40"
                      />
                      <div className="text-left">
                        <p className="font-bold text-ink-100">{r.name}</p>
                        <p className="text-sm text-ink-400">{r.role}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Controls */}
          <div className="mt-8 flex items-center justify-center gap-4">
            <button
              onClick={prev}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-ink-600 text-ink-200 transition-all hover:border-neon hover:text-neon"
              aria-label="Previous"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <div className="flex gap-2">
              {REVIEWS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    current === i ? 'w-8 bg-neon' : 'w-2 bg-ink-600 hover:bg-ink-500'
                  }`}
                  aria-label={`Go to review ${i + 1}`}
                />
              ))}
            </div>
            <button
              onClick={next}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-ink-600 text-ink-200 transition-all hover:border-neon hover:text-neon"
              aria-label="Next"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
