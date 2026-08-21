import { Link } from 'react-router-dom';
import { Dumbbell, Instagram, Facebook, Twitter, Youtube, MapPin, Mail, ExternalLink } from 'lucide-react';
import { BRAND } from '@/lib/brand';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden border-t border-ink-800 bg-ink-950">
      <div className="grid-bg pointer-events-none absolute inset-0 opacity-40" />
      <div className="container-x relative mx-auto px-5 py-16 sm:px-8 lg:px-12">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-neon text-ink-950">
                <Dumbbell className="h-5 w-5" strokeWidth={2.5} />
              </span>
              <span className="display-text text-2xl tracking-wider text-ink-100">
                SKIA <span className="text-neon">MGF</span>
              </span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-300">
              {BRAND.motto} Tirur's trusted destination for women's fitness.
            </p>
            <div className="mt-6 flex gap-3">
              {[Instagram, Facebook, Twitter, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-ink-700 text-ink-300 transition-all duration-300 hover:-translate-y-1 hover:border-neon hover:text-neon"
                  aria-label="social"
                >
                  <Icon className="h-4.5 w-4.5" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="heading-text text-sm font-bold uppercase tracking-wider-2 text-ink-100">
              Quick Links
            </h4>
            <ul className="mt-5 space-y-3 text-sm text-ink-300">
              {[
                ['About', '/about'],
                ['Gallery', '/gallery'],
                ['Contact', '/contact'],
              ].map(([label, path]) => (
                <li key={path}>
                  <Link
                    to={path}
                    className="transition-colors duration-300 hover:text-neon"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="heading-text text-sm font-bold uppercase tracking-wider-2 text-ink-100">
              Our Programs
            </h4>
            <ul className="mt-5 space-y-3 text-sm text-ink-300">
              {['Strength Training', 'Weight Loss', 'Cardio & Fitness', 'Yoga & Mobility', 'Ladies Zumba'].map(
                (p) => (
                  <li key={p}>
                    <Link
                      to="/about"
                      className="transition-colors duration-300 hover:text-neon"
                    >
                      {p}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </div>

          <div>
            <h4 className="heading-text text-sm font-bold uppercase tracking-wider-2 text-ink-100">
              Reach Us
            </h4>
            <ul className="mt-5 space-y-4 text-sm text-ink-300">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4.5 w-4.5 shrink-0 text-neon" />
                <a
                  href={BRAND.mapLink}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-start gap-1 hover:text-neon"
                >
                  <span>{BRAND.location.full}</span>
                  <ExternalLink className="mt-0.5 h-3 w-3 shrink-0 text-ink-500" />
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4.5 w-4.5 shrink-0 text-neon" />
                <a href={`mailto:${BRAND.email}`} className="break-all hover:text-neon">
                  {BRAND.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-ink-800 pt-8 text-xs text-ink-400 sm:flex-row">
          <p>© {year} SKIA MGF Ladies Gym, Tirur. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-neon">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-neon">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
