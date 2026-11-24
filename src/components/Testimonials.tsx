import { useState } from 'react';
import { Quote, Star, ChevronDown } from 'lucide-react';
import { Reveal } from '@/components/Reveal';

interface Review {
  quote: string;
  name: string;
  role: string;
}


const reviews: Review[] = [
  {
    quote:
      'My daughter has been attending Odissi dance classes at NSS, and we couldn\'t be happier with her experience! Saswati, the dance teacher, is truly remarkable. Her enthusiasm and passion for Odissi shine through in every lesson, making it enjoyable for the kids. Saswati is patient and encouraging, allowing my daughter to thrive and gain confidence in her dancing. The classes are well-structured and keep her engaged while teaching the rich cultural heritage of Odissi. I\'ve seen such improvement in my daughter\'s skills and appreciation for dance since she started.',
    name: 'Lopamudra Pattnaik',
    role: 'Parent, Pickering',
  },
  {
    quote:
      'Nritya Sash Studio is a truly special place for anyone seeking authentic Odissi training. Under the expert guidance of the immensely talented Saswati, the academy offers not just dance instruction, but a deep immersion into the grace, rhythm, and spirit of classical Odissi. Saswati\'s teaching blends precision with passion—nurturing each student\'s growth with care, discipline, and a profound respect for tradition. The studio is a serene, inspiring space where the art form is preserved and passed on with integrity. A rare gem for lovers of Indian classical dance.',
    name: 'Jyotsna Purohit',
    role: 'Parent, Whitby',
  },
  {
    quote:
      'We couldn\'t have asked for a better dance teacher for our daughter! Saswati is incredibly talented, patient, and inspiring. The way she makes each class fun while focusing on technique and expression is truly amazing. Highly recommend Nritya Sash Studio to anyone looking for a passionate and dedicated dance instructor.',
    name: 'Rinki Mohapatra',
    role: 'Parent, Toronto',
  },
  {
    quote:
      'My daughter has been learning Odissi under Saswati since the last 2+ years. I have nothing but praise and appreciation for her teaching. She is extremely dedicated and passionate towards her art and helped my daughter\'s dance improve by leaps and bounds.',
    name: 'Navneet Bal',
    role: 'Parent, Toronto',
  },
  {
    quote:
      'Learning from Saswati has been an amazing journey. She is not only an incredible Odissi dancer but also a graceful and patient teacher who inspires through every movement. I feel blessed to experience her art. I performed the Sambalpuri folk dance with her in Canada and enjoyed every moment of it—it was a truly beautiful experience.',
    name: 'Subhalaxmi Sundaray',
    role: 'Performer, Brampton',
  },
  {
    quote:
      'She is highly dedicated and structured in preparing you for the performances. She believes in perfection and helps you achieve that with immense patience.',
    name: 'Suchitra Panigrahi',
    role: 'Student',
  },
];

const columns: Review[][] = [
  [reviews[0], reviews[1]],
  [reviews[2], reviews[3]],
  [reviews[4], reviews[5]],
];

function ReviewCard({
  review,
  expanded,
  onToggle,
}: {
  review: Review;
  expanded: boolean;
  onToggle: () => void;
}) {
  const isLong = review.quote.length > 160;
  return (
    <figure className="group relative rounded-2xl border border-temple-800/80 bg-temple-900/40 p-7 backdrop-blur-sm transition-colors duration-500 hover:border-sandal-400/50 hover:bg-temple-900/70">
      <Quote
        className="absolute right-6 top-6 text-sandal-400/15 transition-colors duration-500 group-hover:text-sandal-400/30"
        size={40}
        strokeWidth={1}
      />
      <div className="mb-4 flex gap-1 text-sandal-400" aria-label="5 out of 5 stars">
        {Array.from({ length: 5 }).map((_, s) => (
          <Star key={s} size={13} fill="currentColor" strokeWidth={0} />
        ))}
      </div>
      <blockquote
        className={`text-sm font-light leading-relaxed text-temple-200 ${
          expanded || !isLong ? '' : 'line-clamp-4'
        }`}
      >
        {review.quote}
      </blockquote>
      {isLong && (
        <button
          onClick={onToggle}
          className="mt-3 flex items-center gap-1 text-[0.65rem] uppercase tracking-[0.18em] text-sandal-400 transition-colors hover:text-sandal-300"
          aria-expanded={expanded}
        >
          {expanded ? 'Read less' : 'Read more'}
          <ChevronDown
            size={13}
            className={`transition-transform duration-300 ${expanded ? 'rotate-180' : ''}`}
          />
        </button>
      )}
      <figcaption className="mt-5 border-t border-temple-800 pt-4">
        <p className="font-display text-lg text-temple-100">{review.name}</p>
        <p className="mt-0.5 text-[0.65rem] uppercase tracking-[0.18em] text-sandal-400">
          {review.role}
        </p>
      </figcaption>
    </figure>
  );
}

export function Testimonials() {
  const [expandedIds, setExpandedIds] = useState<Set<number>>(new Set());

  const toggle = (i: number) =>
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });

  return (
    <section id="testimonials" className="relative overflow-hidden bg-gradient-to-b from-maroon-950 via-temple-950 to-temple-950 py-28 lg:py-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="mb-4 text-xs uppercase tracking-widest2 text-sandal-400">
            Voices of Our Community
          </p>
          <h2 className="font-display text-4xl font-medium text-temple-100 sm:text-5xl lg:text-6xl">
            What Families <span className="italic text-sandal-300">Say</span>
          </h2>
          <div className="gold-line mx-auto mt-6 h-px w-40" />
          <p className="mt-6 text-sm font-light text-temple-300">
            Hover over the reviews to pause and explore.
          </p>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:mt-20 lg:grid-cols-3 lg:gap-8">
          {columns.map((colReviews, col) => (
            <div
              key={col}
              className="relative h-[34rem] overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_8%,black_88%,transparent)] sm:h-[36rem]"
            >
              <div
                className={`flex flex-col gap-6 ${
                  col % 2 === 1 ? 'animate-marquee-down' : 'animate-marquee-up'
                } hover:[animation-play-state:paused]`}
              >
                {[0, 1].map((loop) =>
                  colReviews.map((r, i) => {
                    const id = col * 2 + i;
                    return (
                      <div key={`${loop}-${id}`} className="shrink-0">
                        <ReviewCard
                          review={r}
                          expanded={expandedIds.has(id)}
                          onToggle={() => toggle(id)}
                        />
                      </div>
                    );
                  }),
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
