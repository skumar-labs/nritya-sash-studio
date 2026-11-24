import { Sparkles } from 'lucide-react';
import { useParallax } from '@/hooks/useParallax';
import { Reveal } from '@/components/Reveal';

export function About() {
  const { ref, offset } = useParallax(0.12);

  return (
    <section id="about" ref={ref} className="relative overflow-hidden bg-temple-950 py-28 lg:py-36">
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2 lg:gap-20 lg:px-10">
        <Reveal className="relative order-2 lg:order-1">
          <div className="relative">
            <div className="absolute -inset-4 rounded-t-full border border-sandal-400/30" />
            <div className="overflow-hidden rounded-t-full shadow-2xl shadow-black/50">
              <img
                src="/about-saswati.webp"
                alt="Saswati Soumya Sahoo, Founder and Artistic Director"
                className="aspect-[3/4] w-full object-cover object-top transition-transform duration-700 hover:scale-105"
                style={{ transform: `translateY(${offset * 0.3}px)` }}
              />
            </div>
            <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-maroon-600 px-8 py-3 text-xs uppercase tracking-[0.2em] text-temple-50 shadow-xl">
              Guru · Performer · Educator
            </div>
          </div>
        </Reveal>

        <div className="order-1 lg:order-2">
          <Reveal>
            <p className="mb-4 flex items-center gap-3 text-xs uppercase tracking-widest2 text-sandal-400">
              <Sparkles size={14} /> The Artistic Director
            </p>
            <h2 className="font-display text-4xl font-medium leading-tight text-temple-100 sm:text-5xl lg:text-6xl">
              Saswati Soumya{' '}
              <span className="italic text-sandal-300">Sahoo</span>
            </h2>
            <div className="gold-line mt-6 h-px w-40" />
          </Reveal>

          <Reveal delay={150}>
            <p className="mt-8 text-lg font-light leading-relaxed text-temple-200">
              A <span className="text-sandal-300">Doordarshan-recognized Odissi dancer</span>,
              certified Odissi dance educator, and the Founder & Artistic Director of
              Nritya Sash Studio, Saswati carries the temple tradition of Odisha to
              Whitby and the Greater Toronto Area.
            </p>
            <p className="mt-5 text-base font-light leading-relaxed text-temple-300/90">
              Trained in the classical repertoire — from the meditative Batu to the
              lyrical abhinaya of Odia poetry — she has performed on festival stages
              across India and Canada, and now shapes the next generation of dancers
              with the same rigour and devotion her gurus passed to her. Her classes
              welcome children, teens, adults, and moms who always dreamed of dancing.
            </p>
          </Reveal>

          <Reveal delay={300}>
            <div className="mt-10 grid grid-cols-3 gap-6 border-t border-temple-800 pt-8">
              {[
                { value: '20+', label: 'Years of Sadhana' },
                { value: '687+', label: 'Community on YouTube' },
                { value: '∞', label: 'Love for Odissi' },
              ].map((s) => (
                <div key={s.label}>
                  <p className="font-display text-3xl text-sandal-300 sm:text-4xl">{s.value}</p>
                  <p className="mt-1 text-[0.65rem] uppercase tracking-[0.18em] text-temple-300">
                    {s.label}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
