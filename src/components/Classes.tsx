import { Baby, Users, Heart, GraduationCap } from 'lucide-react';
import { Reveal } from '@/components/Reveal';

const classes = [
  {
    icon: Baby,
    title: 'Little Mudras',
    subtitle: 'Ages 4–7',
    description:
      'A playful first step into Odissi — rhythm games, stories of Jagannath, and the foundational postures taught through joy.',
    level: 'Beginner friendly',
  },
  {
    icon: GraduationCap,
    title: 'Rising Dancers',
    subtitle: 'Ages 8–15',
    description:
      'Structured training in the classical repertoire: chowka and tribhangi, hastas, and the first pieces of the margam.',
    level: 'Graded progression',
  },
  {
    icon: Heart,
    title: 'Moms & Me',
    subtitle: 'Adults & mothers',
    description:
      'It is never too late. A warm, no-pressure space for women who always dreamed of dancing — flexibility, grace, and community.',
    level: 'All levels',
  },
  {
    icon: Users,
    title: 'Online Sadhana',
    subtitle: 'Anywhere in the world',
    description:
      'Live, personal online sessions for students across Canada and beyond — the same curriculum, guided week by week.',
    level: 'Live & interactive',
  },
];

export function Classes() {
  return (
    <section id="classes" className="relative overflow-hidden bg-gradient-to-b from-temple-950 via-maroon-950 to-temple-950 py-28 lg:py-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="mb-4 text-xs uppercase tracking-widest2 text-sandal-400">
            Paths of Learning
          </p>
          <h2 className="font-display text-4xl font-medium text-temple-100 sm:text-5xl lg:text-6xl">
            Classes at the <span className="italic text-sandal-300">Studio</span>
          </h2>
          <div className="gold-line mx-auto mt-6 h-px w-40" />
          <p className="mt-6 text-base font-light leading-relaxed text-temple-300">
            In-person in Whitby, serving Durham Region and the GTA — plus live online
            training for dancers everywhere.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:mt-20 lg:gap-8">
          {classes.map((c, i) => (
            <Reveal key={c.title} delay={i * 120}>
              <article className="group relative h-full overflow-hidden rounded-2xl border border-temple-800/80 bg-temple-900/40 p-8 backdrop-blur-sm transition-all duration-500 hover:-translate-y-2 hover:border-sandal-400/50 hover:bg-temple-900/70 hover:shadow-2xl hover:shadow-maroon-950/60">
                <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-sandal-400/5 transition-all duration-700 group-hover:scale-[2.5] group-hover:bg-sandal-400/10" />
                <div className="relative">
                  <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-full border border-sandal-400/40 text-sandal-300 transition-all duration-500 group-hover:bg-sandal-400 group-hover:text-temple-950">
                    <c.icon size={24} strokeWidth={1.5} />
                  </div>
                  <h3 className="font-display text-2xl text-temple-100 sm:text-3xl">{c.title}</h3>
                  <p className="mt-1 text-xs uppercase tracking-[0.2em] text-maroon-300">{c.subtitle}</p>
                  <p className="mt-4 text-sm font-light leading-relaxed text-temple-300">
                    {c.description}
                  </p>
                  <p className="mt-6 inline-block rounded-full border border-temple-700 px-4 py-1.5 text-[0.65rem] uppercase tracking-[0.18em] text-sandal-400">
                    {c.level}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={200} className="mt-14 text-center">
          <p className="mb-6 font-display text-xl italic text-temple-200">
            "Rooted in tradition, dancing to the rhythms of Odisha."
          </p>
          <a
            href="#contact"
            className="inline-block rounded-full bg-sandal-400 px-8 py-3.5 text-sm uppercase tracking-[0.18em] text-temple-950 transition-all duration-300 hover:-translate-y-0.5 hover:bg-sandal-300 hover:shadow-xl hover:shadow-sandal-900/40"
          >
            Reserve a Free Trial Class
          </a>
        </Reveal>
      </div>
    </section>
  );
}
