import { useParallax } from '@/hooks/useParallax';
import { Reveal } from '@/components/Reveal';

const steps = [
  {
    numeral: '१',
    title: 'Namaskar & Batu',
    text: 'Every class opens with the salutation to Mother Earth, then moves into Batu — pure, sculptural movement in honour of Lord Shiva.',
  },
  {
    numeral: '२',
    title: 'Pallavi',
    text: 'The flowering of pure dance: rhythm, melody and grace woven together in chowka and tribhangi, like falling rain and dancing peacocks.',
  },
  {
    numeral: '३',
    title: 'Abhinaya',
    text: 'Expression — the poetry of Odia and Sanskrit verse told through the eyes, hands and heart, in the devadasi tradition.',
  },
  {
    numeral: '४',
    title: 'Moksha',
    text: 'The culmination: movement as liberation itself. Where the dancer dissolves into the dance, and the audience feels it.',
  },
];

export function Journey() {
  const { ref, offset } = useParallax(0.08);

  return (
    <section id="journey" ref={ref} className="relative overflow-hidden bg-temple-950 py-28 lg:py-40">
      {/* Parallax temple-carving texture */}
      <div
        className="absolute inset-0 opacity-15"
        style={{ transform: `translateY(${offset * 2}px) scale(1.15)` }}
      >
        <img
          src="/temple-texture.webp"
          alt=""
          aria-hidden
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-temple-950 via-transparent to-temple-950" />
      </div>

      <div className="relative mx-auto max-w-4xl px-6 lg:px-10">
        <Reveal className="text-center">
          <p className="mb-4 text-xs uppercase tracking-widest2 text-sandal-400">
            The Repertoire
          </p>
          <h2 className="font-display text-4xl font-medium text-temple-100 sm:text-5xl lg:text-6xl">
            A Dancer's <span className="italic text-sandal-300">Journey</span>
          </h2>
          <div className="gold-line mx-auto mt-6 h-px w-40" />
          <p className="mx-auto mt-6 max-w-xl text-base font-light leading-relaxed text-temple-300">
            An Odissi recital unfolds like a temple rising — each movement a carved
            stone, each item a stage on the path from earth to liberation.
          </p>
        </Reveal>

        <div className="relative mt-16 lg:mt-24">
          <div className="absolute bottom-8 left-[2.35rem] top-8 hidden w-px bg-gradient-to-b from-transparent via-sandal-400/40 to-transparent sm:block" />
          <div className="space-y-12">
            {steps.map((s, i) => (
              <Reveal key={s.numeral} delay={i * 120}>
                <div className="flex gap-8">
                  <div className="relative flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-sandal-400/50 bg-temple-950 font-display text-2xl text-sandal-300 shadow-lg shadow-black/40">
                    {s.numeral}
                    <div className="absolute inset-2 rounded-full border border-dashed border-sandal-400/25" style={{ animation: 'mandala-spin 40s linear infinite' }} />
                  </div>
                  <div className="pt-2">
                    <h3 className="font-display text-2xl text-temple-100 sm:text-3xl">{s.title}</h3>
                    <p className="mt-3 max-w-xl text-sm font-light leading-relaxed text-temple-300 sm:text-base">
                      {s.text}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
