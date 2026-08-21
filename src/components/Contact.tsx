import { useState, type FormEvent } from 'react';
import { MapPin, Mail, Clock, Send, CheckCircle2, Loader2, AlertCircle, ExternalLink } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { supabase } from '@/lib/supabase';
import { BRAND } from '@/lib/brand';

const CONTACT_INFO = [
  { icon: MapPin, label: 'Visit Us', value: `${BRAND.location.line1} — ${BRAND.location.line2}` },
  { icon: Mail, label: 'Mail Us', value: BRAND.email, href: `mailto:${BRAND.email}` },
  { icon: Clock, label: 'Working Hours', value: BRAND.hours },
];

type Status = 'idle' | 'loading' | 'success' | 'error';

export default function Contact() {
  const [status, setStatus] = useState<Status>('idle');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = (data: Record<string, string>) => {
    const e: Record<string, string> = {};
    if (!data.name || data.name.trim().length < 2) e.name = 'Please enter your name';
    if (!data.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) e.email = 'Enter a valid email';
    if (!data.phone || data.phone.replace(/\D/g, '').length < 8) e.phone = 'Enter a valid phone number';
    if (!data.message || data.message.trim().length < 10) e.message = 'Tell us a bit more (10+ characters)';
    return e;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries()) as Record<string, string>;
    const validationErrors = validate(data);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});

    if (!supabase) {
      setStatus('error');
      setTimeout(() => setStatus('idle'), 5000);
      return;
    }

    setStatus('loading');
    try {
      const { error } = await supabase.from('contact_submissions').insert({
        name: data.name.trim(),
        email: data.email.trim(),
        phone: data.phone.trim(),
        message: data.message.trim(),
      });
      if (error) throw error;
      setStatus('success');
      form.reset();
      setTimeout(() => setStatus('idle'), 5000);
    } catch {
      setStatus('error');
      setTimeout(() => setStatus('idle'), 5000);
    }
  };

  return (
    <section id="contact" className="relative overflow-hidden bg-ink-900 section-pad">
      <div className="grid-bg pointer-events-none absolute inset-0 opacity-20" />
      <div className="container-x relative">
        <SectionHeading
          eyebrow="Get In Touch"
          title={
            <>
              READY TO <span className="text-neon">START?</span> LET'S TALK.
            </>
          }
          subtitle="Book a free trial, ask about admissions, or just say hello. We reply within hours."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          {/* Contact form */}
          <div className="card-base p-7 sm:p-9">
            <h3 className="display-text text-3xl text-ink-100">Send a Message</h3>
            <p className="mt-2 text-sm text-ink-300">Fill out the form and we'll get back to you shortly.</p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
              <div className="grid gap-5 sm:grid-cols-2">
                <Field
                  label="Full Name"
                  name="name"
                  type="text"
                  placeholder="Your Name"
                  error={errors.name}
                />
                <Field
                  label="Phone"
                  name="phone"
                  type="tel"
                  placeholder="Your phone number"
                  error={errors.phone}
                />
              </div>
              <Field
                label="Email"
                name="email"
                type="email"
                placeholder="you@example.com"
                error={errors.email}
              />
              <div>
                <label className="mb-1.5 block text-sm font-semibold text-ink-200">Message</label>
                <textarea
                  name="message"
                  rows={4}
                  placeholder="Tell us about your fitness goals..."
                  className={`w-full resize-none rounded-lg border bg-ink-800 px-4 py-3 text-sm text-ink-100 placeholder:text-ink-500 outline-none transition-colors ${
                    errors.message ? 'border-blood-400' : 'border-ink-600 focus:border-neon'
                  }`}
                />
                {errors.message && (
                  <p className="mt-1 flex items-center gap-1.5 text-xs text-blood-400">
                    <AlertCircle className="h-3.5 w-3.5" /> {errors.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={status === 'loading' || status === 'success'}
                className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-70"
              >
                {status === 'loading' && (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" /> Sending...
                  </>
                )}
                {status === 'success' && (
                  <>
                    <CheckCircle2 className="h-4 w-4" /> Message Sent!
                  </>
                )}
                {(status === 'idle' || status === 'error') && (
                  <>
                    <Send className="h-4 w-4" /> Send Message
                  </>
                )}
              </button>

              {status === 'success' && (
                <p className="flex items-center justify-center gap-2 rounded-lg border border-green-500/30 bg-green-500/10 px-4 py-3 text-sm text-green-400">
                  <CheckCircle2 className="h-4 w-4" />
                  Thanks! We'll be in touch within a few hours.
                </p>
              )}
              {status === 'error' && (
                <p className="flex items-center justify-center gap-2 rounded-lg border border-blood-500/30 bg-blood-500/10 px-4 py-3 text-sm text-blood-400">
                  <AlertCircle className="h-4 w-4" />
                  Something went wrong. Please try again or email us directly.
                </p>
              )}
            </form>
          </div>

          {/* Contact info + map */}
          <div className="flex flex-col gap-6">
            <div className="grid gap-4 sm:grid-cols-3">
              {CONTACT_INFO.map((info) => (
                <div
                  key={info.label}
                  className="group flex flex-col items-start gap-3 rounded-2xl border border-ink-700 bg-ink-800 p-5 transition-all duration-300 hover:border-neon/40"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-ink-700 text-neon transition-all duration-300 group-hover:scale-110 group-hover:bg-neon group-hover:text-ink-950">
                    <info.icon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs uppercase tracking-wide text-ink-400">{info.label}</p>
                    {info.href ? (
                      <a
                        href={info.href}
                        className="mt-1 block break-all text-sm font-semibold text-ink-100 hover:text-neon"
                      >
                        {info.value}
                      </a>
                    ) : (
                      <p className="mt-1 text-sm font-semibold leading-relaxed text-ink-100">{info.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Google Map Section */}
            <div className="group relative flex-1 min-h-[320px] overflow-hidden rounded-2xl border border-ink-700">
              <iframe
                title="SKIA MGF Ladies Fitness Center Location"
                src={BRAND.mapSrc}
                className="h-full w-full border-0 grayscale-[30%] invert-[90%] hue-rotate-180"
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
              />

              <div className="pointer-events-none absolute left-4 top-4 rounded-lg border border-ink-800 bg-ink-950/90 px-4 py-2.5 backdrop-blur-sm">
                <p className="text-sm font-bold text-neon">SKIA MGF Ladies Fitness Center</p>
                <p className="text-xs text-ink-300">Al Ameen Complex · Opposite Bus Stand, Tirur</p>
              </div>

              <a
                href={BRAND.mapLink}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute bottom-4 right-4 flex items-center gap-1.5 rounded-lg bg-neon px-3 py-2 text-xs font-bold text-ink-950 opacity-90 transition-opacity hover:opacity-100"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                Open in Google Maps
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type,
  placeholder,
  error,
}: {
  label: string;
  name: string;
  type: string;
  placeholder: string;
  error?: string;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-semibold text-ink-200">{label}</label>
      <input
        name={name}
        type={type}
        placeholder={placeholder}
        className={`w-full rounded-lg border bg-ink-800 px-4 py-3 text-sm text-ink-100 placeholder:text-ink-500 outline-none transition-colors ${
          error ? 'border-blood-400' : 'border-ink-600 focus:border-neon'
        }`}
      />
      {error && (
        <p className="mt-1 flex items-center gap-1.5 text-xs text-blood-400">
          <AlertCircle className="h-3.5 w-3.5" /> {error}
        </p>
      )}
    </div>
  );
}
