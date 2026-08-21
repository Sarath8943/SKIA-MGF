import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Dumbbell } from 'lucide-react';
import { useScrolled } from '@/hooks/useScrollReveal';

const NAV_LINKS = [
  { path: '/', label: 'Home' },
  { path: '/about', label: 'About' },
  { path: '/gallery', label: 'Gallery' },
  { path: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const scrolled = useScrolled(40);
  const location = useLocation();

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-ink-950/85 py-3 shadow-[0_8px_30px_rgba(0,0,0,0.6)] backdrop-blur-xl'
            : 'bg-ink-950/60 py-5 backdrop-blur-sm'
        }`}
      >
        <nav className="container-x mx-auto flex items-center justify-between px-5 sm:px-8 lg:px-12">
          <Link to="/" className="group flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-neon text-ink-950 transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110">
              <Dumbbell className="h-5 w-5" strokeWidth={2.5} />
            </span>
            <span className="display-text text-2xl tracking-wider text-ink-100">
              SKIA <span className="text-neon">MGF</span>
            </span>
          </Link>

          <ul className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((link) => {
              const isActive =
                link.path === '/'
                  ? location.pathname === '/'
                  : location.pathname.startsWith(link.path);
              return (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className={`relative rounded-md px-3.5 py-2 text-sm font-semibold uppercase tracking-wide transition-colors duration-300 ${
                      isActive ? 'text-neon' : 'text-ink-200 hover:text-ink-100'
                    }`}
                  >
                    {link.label}
                    <span
                      className={`absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-neon transition-all duration-300 ${
                        isActive ? 'opacity-100' : 'opacity-0'
                      }`}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>

          <button
            onClick={() => setOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-ink-600 text-ink-100 lg:hidden"
            aria-label="Toggle menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </nav>
      </header>

      {/* Mobile drawer */}
      <div
        className={`fixed inset-0 z-40 lg:hidden ${open ? 'pointer-events-auto' : 'pointer-events-none'}`}
      >
        <div
          className={`absolute inset-0 bg-ink-950/70 backdrop-blur-sm transition-opacity duration-300 ${
            open ? 'opacity-100' : 'opacity-0'
          }`}
          onClick={() => setOpen(false)}
        />
        <aside
          className={`absolute right-0 top-0 flex h-full w-[78%] max-w-sm flex-col bg-ink-900 px-6 py-24 shadow-2xl transition-transform duration-500 ${
            open ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((link, i) => {
              const isActive =
                link.path === '/'
                  ? location.pathname === '/'
                  : location.pathname.startsWith(link.path);
              return (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className={`flex w-full items-center justify-between rounded-lg px-4 py-3.5 text-left text-base font-semibold uppercase tracking-wide transition-all duration-300 ${
                      isActive
                        ? 'bg-neon/10 text-neon'
                        : 'text-ink-200 hover:bg-ink-800 hover:text-ink-100'
                    }`}
                    style={{ transitionDelay: open ? `${i * 40}ms` : '0ms' }}
                  >
                    {link.label}
                  
                  </Link>
                </li>
              );
            })}
          </ul>
        </aside>
      </div>
    </>
  );
}
