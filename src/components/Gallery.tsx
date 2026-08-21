import { useEffect, useState } from 'react';
import { X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { useScrollReveal } from '@/hooks/useScrollReveal';

const PHOTOS = [
  { src: 'https://images.pexels.com/photos/2294400/pexels-photo-2294400.jpeg?auto=compress&cs=tinysrgb&w=1200', alt: 'Woman training with rope', span: 'lg:row-span-2' },
  { src: 'https://images.pexels.com/photos/14524650/pexels-photo-14524650.jpeg?auto=compress&cs=tinysrgb&w=800', alt: 'Woman weightlifting with barbell', span: '' },
  { src: 'https://images.pexels.com/photos/3757376/pexels-photo-3757376.jpeg?auto=compress&cs=tinysrgb&w=800', alt: 'Woman lifting dumbbells', span: '' },
  { src: 'https://images.pexels.com/photos/38453215/pexels-photo-38453215.jpeg?auto=compress&cs=tinysrgb&w=1200', alt: 'Woman strength training at gym', span: 'lg:col-span-2' },
  { src: 'https://images.pexels.com/photos/136404/pexels-photo-136404.jpeg?auto=compress&cs=tinysrgb&w=800', alt: 'Woman leg press workout', span: '' },
  { src: 'https://images.pexels.com/photos/1554824/pexels-photo-1554824.jpeg?auto=compress&cs=tinysrgb&w=800', alt: 'Fit woman lifting weights', span: '' },
  { src: 'https://images.pexels.com/photos/6285188/pexels-photo-6285188.jpeg?auto=compress&cs=tinysrgb&w=800', alt: 'Woman with dumbbells by window', span: '' },
  { src: 'https://images.pexels.com/photos/4854260/pexels-photo-4854260.jpeg?auto=compress&cs=tinysrgb&w=1200', alt: 'Woman selecting dumbbell', span: 'lg:col-span-2' },
];

export default function Gallery() {
  const [lightbox, setLightbox] = useState<number | null>(null);

  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null);
      if (e.key === 'ArrowRight') setLightbox((p) => (p === null ? p : (p + 1) % PHOTOS.length));
      if (e.key === 'ArrowLeft') setLightbox((p) => (p === null ? p : (p - 1 + PHOTOS.length) % PHOTOS.length));
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [lightbox]);

  return (
    <section id="gallery" className="relative overflow-hidden bg-ink-900 section-pad">
      <div className="container-x">
        <SectionHeading
          eyebrow="Photo Gallery"
          title={
            <>
              STEP <span className="text-neon">INSIDE</span> SKIA MGF
            </>
          }
          subtitle="A glimpse of our ladies-only fitness space. Click any photo to expand."
        />

        <div className="mt-14 grid auto-rows-[180px] grid-cols-2 gap-3 sm:auto-rows-[220px] lg:grid-cols-4">
          {PHOTOS.map((photo, i) => (
            <GalleryItem key={i} photo={photo} index={i} onOpen={() => setLightbox(i)} />
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox !== null && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-ink-950/95 p-4 backdrop-blur-md"
          onClick={() => setLightbox(null)}
        >
          <button
            className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full border border-ink-600 text-ink-100 transition-colors hover:border-neon hover:text-neon"
            onClick={() => setLightbox(null)}
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
          <button
            className="absolute left-4 flex h-12 w-12 items-center justify-center rounded-full border border-ink-600 text-ink-100 transition-colors hover:border-neon hover:text-neon sm:left-8"
            onClick={(e) => {
              e.stopPropagation();
              setLightbox((p) => (p === null ? p : (p - 1 + PHOTOS.length) % PHOTOS.length));
            }}
            aria-label="Previous"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <img
            src={PHOTOS[lightbox].src}
            alt={PHOTOS[lightbox].alt}
            className="max-h-[78vh] max-w-[92vw] rounded-xl object-contain shadow-2xl sm:max-h-[85vh] sm:rounded-2xl"
            onClick={(e) => e.stopPropagation()}
          />
          <button
            className="absolute right-4 flex h-12 w-12 items-center justify-center rounded-full border border-ink-600 text-ink-100 transition-colors hover:border-neon hover:text-neon sm:right-8"
            onClick={(e) => {
              e.stopPropagation();
              setLightbox((p) => (p === null ? p : (p + 1) % PHOTOS.length));
            }}
            aria-label="Next"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
          <span className="absolute bottom-6 left-1/2 -translate-x-1/2 rounded-full bg-ink-800 px-4 py-1.5 text-xs text-ink-300">
            {lightbox + 1} / {PHOTOS.length}
          </span>
        </div>
      )}
    </section>
  );
}

function GalleryItem({
  photo,
  index,
  onOpen,
}: {
  photo: (typeof PHOTOS)[number];
  index: number;
  onOpen: () => void;
}) {
  const { ref, inView } = useScrollReveal<HTMLButtonElement>({ threshold: 0.1 });
  return (
    <button
      ref={ref}
      onClick={onOpen}
      className={`group relative overflow-hidden rounded-xl border border-ink-700 ${photo.span}`}
      style={{
        transform: inView ? 'scale(1)' : 'scale(0.92)',
        opacity: inView ? 1 : 0,
        transition: `all 0.6s cubic-bezier(0.16,1,0.3,1) ${index * 0.05}s`,
      }}
    >
      <img
        src={photo.src}
        alt={photo.alt}
        loading="lazy"
        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink-950/80 via-transparent to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-30" />
      <span className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-neon text-ink-950 opacity-0 transition-all duration-300 group-hover:opacity-100 group-hover:scale-110">
        <ZoomIn className="h-4.5 w-4.5" />
      </span>
    </button>
  );
}
