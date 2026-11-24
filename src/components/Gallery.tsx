import { useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { useParallax } from '@/hooks/useParallax';
import { Reveal } from '@/components/Reveal';

const photos = [
  { src: '/gallery-1.webp', caption: 'Annual showcase — young dancers of the studio' },
  { src: '/gallery-2.webp', caption: 'Mudra — the language of the hands' },
  { src: '/gallery-3.webp', caption: 'Weekend practice in the Whitby studio' },
  { src: '/gallery-4.webp', caption: 'Abhinaya on stage — expression and devotion' },
];

export function Gallery() {
  const { ref, offset } = useParallax(0.06);
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <section id="gallery" ref={ref} className="relative overflow-hidden bg-maroon-950 py-28 lg:py-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="mb-4 text-xs uppercase tracking-widest2 text-sandal-400">
            Moments in Motion
          </p>
          <h2 className="font-display text-4xl font-medium text-temple-100 sm:text-5xl lg:text-6xl">
            Studio <span className="italic text-sandal-300">Gallery</span>
          </h2>
          <div className="gold-line mx-auto mt-6 h-px w-40" />
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
          {photos.map((p, i) => (
            <Reveal key={p.src} delay={i * 100} className={i % 2 === 1 ? 'lg:mt-12' : ''}>
              <button
                onClick={() => setSelected(i)}
                className="group relative block w-full overflow-hidden rounded-xl shadow-xl shadow-black/40 focus:outline-none focus:ring-2 focus:ring-sandal-400"
                aria-label={`View photo: ${p.caption}`}
              >
                <img
                  src={p.src}
                  alt={p.caption}
                  loading="lazy"
                  className="aspect-[3/4] w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  style={{ transform: `translateY(${offset * (i % 2 === 0 ? 0.4 : 0.7)}px)` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-temple-950/90 via-transparent to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-100" />
                <p className="absolute bottom-0 left-0 right-0 translate-y-2 p-5 text-left text-sm font-light text-temple-100 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  {p.caption}
                </p>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {selected !== null && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-temple-950/95 p-6 backdrop-blur-sm"
          style={{ animation: 'fade-in 0.3s ease' }}
          onClick={() => setSelected(null)}
          role="dialog"
          aria-modal="true"
        >
          <button
            className="absolute right-6 top-6 text-temple-200 transition-colors hover:text-sandal-300"
            onClick={() => setSelected(null)}
            aria-label="Close"
          >
            <X size={30} />
          </button>
          <button
            className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full border border-temple-700 p-3 text-temple-200 transition-colors hover:border-sandal-400 hover:text-sandal-300 sm:left-10"
            onClick={(e) => {
              e.stopPropagation();
              setSelected((selected + photos.length - 1) % photos.length);
            }}
            aria-label="Previous photo"
          >
            <ChevronLeft size={22} />
          </button>
          <figure className="max-h-[85vh] max-w-3xl" onClick={(e) => e.stopPropagation()}>
            <img
              src={photos[selected].src}
              alt={photos[selected].caption}
              className="max-h-[75vh] rounded-lg object-contain shadow-2xl"
            />
            <figcaption className="mt-4 text-center font-display text-lg italic text-temple-200">
              {photos[selected].caption}
            </figcaption>
          </figure>
          <button
            className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full border border-temple-700 p-3 text-temple-200 transition-colors hover:border-sandal-400 hover:text-sandal-300 sm:right-10"
            onClick={(e) => {
              e.stopPropagation();
              setSelected((selected + 1) % photos.length);
            }}
            aria-label="Next photo"
          >
            <ChevronRight size={22} />
          </button>
        </div>
      )}
    </section>
  );
}
