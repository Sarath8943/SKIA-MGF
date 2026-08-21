import { useEffect, useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { BRAND } from '@/lib/brand';

const DEFAULT_MSG = `Hi ${BRAND.name}! I'd like to know more about admissions and a free trial.`;

export default function WhatsAppButton() {
  const [open, setOpen] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 1800);
    return () => clearTimeout(t);
  }, []);

  const link = `https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent(DEFAULT_MSG)}`;

  return (
    <div
      className={`fixed bottom-4 right-4 z-50 flex flex-col items-end gap-3 transition-all duration-500 sm:bottom-5 sm:right-5 ${
        visible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
      }`}
    >
      {open && (
        <div className="w-[17rem] max-w-[calc(100vw-2rem)] overflow-hidden rounded-2xl border border-ink-700 bg-ink-900 shadow-2xl sm:w-72">
          <div className="flex items-center justify-between bg-[#075e54] px-4 py-3">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15">
                <MessageCircle className="h-5 w-5 text-white" />
              </div>
              <div>
                <p className="text-sm font-bold text-white">SKIA MGF Ladies Gym</p>
                <p className="text-[11px] text-green-200">Typically replies in minutes</p>
              </div>
            </div>
            <button
              onClick={() => setOpen(false)}
              className="text-white/80 hover:text-white"
              aria-label="Close"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <div className="p-4">
            <div className="rounded-xl rounded-tl-none bg-ink-800 px-3.5 py-2.5 text-sm text-ink-100">
              Hey there! 👋 Got questions about admissions, classes, or a free trial? Chat with us
              now.
            </div>
            <a
              href={link}
              target="_blank"
              rel="noreferrer"
              className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg bg-[#25d366] py-2.5 text-sm font-bold text-white transition-transform hover:scale-[1.02]"
            >
              <MessageCircle className="h-4 w-4" />
              Start Chat
            </a>
          </div>
        </div>
      )}

      <button
        onClick={() => setOpen((v) => !v)}
        className="relative flex h-12 w-12 items-center justify-center rounded-full bg-[#25d366] text-white shadow-[0_8px_24px_rgba(37,211,102,0.5)] transition-transform duration-300 hover:scale-110 sm:h-14 sm:w-14"
        aria-label="WhatsApp chat"
      >
        {!open && (
          <>
            <span className="absolute inset-0 rounded-full bg-[#25d366] animate-pulse-ring" />
            <span className="absolute inset-0 rounded-full bg-[#25d366] animate-pulse-ring" style={{ animationDelay: '1s' }} />
          </>
        )}
        <MessageCircle className="relative h-6 w-6 sm:h-7 sm:w-7" fill="currentColor" />
      </button>
    </div>
  );
}
