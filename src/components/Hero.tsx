import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Volume2, VolumeX } from 'lucide-react';

export function Hero() {
  const [scrollY, setScrollY] = useState(0);
  const [muted, setMuted] = useState(true);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const toggleSound = () => {
    const win = iframeRef.current?.contentWindow;
    if (!win) return;
    win.postMessage(
      JSON.stringify({ event: 'command', func: muted ? 'unMute' : 'mute', args: [] }),
      '*',
    );
    win.postMessage(
      JSON.stringify({ event: 'command', func: 'playVideo', args: [] }),
      '*',
    );
    setMuted(!muted);
  };

  return (
    <section id="home" className="relative h-[100svh] min-h-[620px] overflow-hidden">
      {/* Cinematic video background with parallax */}
      <div
        className="absolute inset-0"
        style={{ transform: `translateY(${scrollY * 0.35}px) scale(1.12)` }}
      >
        <iframe
          ref={iframeRef}
          className="pointer-events-none absolute left-1/2 top-1/2 h-[177.78vw] min-h-full w-[177.78vh] min-w-full -translate-x-1/2 -translate-y-1/2"
          src={`https://www.youtube.com/embed/_wTJJMA8VP0?autoplay=1&mute=1&loop=1&playlist=_wTJJMA8VP0&start=50&controls=0&rel=0&playsinline=1&modestbranding=1&iv_load_policy=3&disablekb=1&enablejsapi=1&origin=${encodeURIComponent(window.location.origin)}`}
          title="Nritya Sash Studio — Odissi dance"
          allow="autoplay; encrypted-media"
          tabIndex={-1}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-temple-950/70 via-temple-950/45 to-temple-950" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(42,15,13,0.55)_100%)]" />
      </div>

      {/* Rotating mandala accent */}
      <div
        className="pointer-events-none absolute -right-40 top-1/2 h-[34rem] w-[34rem] -translate-y-1/2 rounded-full border border-sandal-400/15 opacity-40"
        style={{
          transform: `translateY(calc(-50% + ${scrollY * 0.12}px)) rotate(${scrollY * 0.05}deg)`,
        }}
      >
        <div className="absolute inset-6 rounded-full border border-dashed border-sandal-400/20" />
        <div className="absolute inset-16 rounded-full border border-sandal-400/10" />
        <div className="absolute inset-24 rounded-full border border-dotted border-maroon-400/20" />
      </div>

      {/* Content */}
      <div
        className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center"
        style={{
          transform: `translateY(${scrollY * 0.18}px)`,
          opacity: Math.max(0, 1 - scrollY / 550),
        }}
      >
        <p
          className="mb-6 text-[0.65rem] uppercase tracking-widest2 text-sandal-300 opacity-0"
          style={{ animation: 'rise-in 1.2s cubic-bezier(0.22,1,0.36,1) 0.3s forwards' }}
        >
          Whitby · Greater Toronto Area · Canada
        </p>

        <h1 className="font-display text-6xl font-medium leading-[1.05] text-temple-50 text-shadow-deep sm:text-7xl md:text-8xl">
          <span
            className="block opacity-0"
            style={{ animation: 'rise-in 1.2s cubic-bezier(0.22,1,0.36,1) 0.55s forwards' }}
          >
            Nritya Sash
          </span>
          <span
            className="mt-3 block text-3xl font-light italic tracking-wide text-sandal-300 sm:text-4xl md:text-5xl opacity-0"
            style={{ animation: 'rise-in 1.2s cubic-bezier(0.22,1,0.36,1) 0.85s forwards' }}
          >
            where every gesture is a prayer
          </span>
        </h1>

        <div
          className="gold-line mt-8 h-px w-56 opacity-0"
          style={{ animation: 'fade-in 1.4s ease 1.2s forwards' }}
        />

        <p
          className="mt-8 max-w-xl text-base font-light leading-relaxed text-temple-100/90 opacity-0 sm:text-lg"
          style={{ animation: 'rise-in 1.2s cubic-bezier(0.22,1,0.36,1) 1.35s forwards' }}
        >
          Odissi — one of India's oldest classical dances — taught with devotion,
          discipline and joy in the heart of Durham Region.
        </p>

        <div
          className="mt-10 flex flex-col items-center gap-4 opacity-0 sm:flex-row"
          style={{ animation: 'rise-in 1.2s cubic-bezier(0.22,1,0.36,1) 1.65s forwards' }}
        >
          <a
            href="#classes"
            className="rounded-full bg-maroon-500 px-8 py-3.5 text-sm uppercase tracking-[0.18em] text-temple-50 shadow-lg shadow-maroon-900/50 transition-all duration-300 hover:-translate-y-0.5 hover:bg-maroon-600 hover:shadow-xl"
          >
            Begin Your Journey
          </a>
          <a
            href="#about"
            className="rounded-full border border-temple-200/40 px-8 py-3.5 text-sm uppercase tracking-[0.18em] text-temple-100 backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-sandal-400 hover:text-sandal-300"
          >
            Meet the Guru
          </a>
        </div>
      </div>

      {/* Sound toggle */}
      <button
        onClick={toggleSound}
        className="absolute bottom-8 right-6 z-20 flex items-center gap-2.5 rounded-full border border-temple-200/30 bg-temple-950/50 px-4 py-2.5 text-[0.65rem] uppercase tracking-[0.18em] text-temple-100 backdrop-blur-md transition-all duration-300 hover:border-sandal-400 hover:text-sandal-300 sm:right-10"
        aria-label={muted ? 'Turn sound on' : 'Turn sound off'}
      >
        {muted ? <VolumeX size={15} /> : <Volume2 size={15} />}
        {muted ? 'Sound Off' : 'Sound On'}
      </button>

      {/* Scroll cue */}
      <a
        href="#about"
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-sandal-400/80 transition-colors hover:text-sandal-300"
        aria-label="Scroll down"
        style={{ opacity: Math.max(0, 1 - scrollY / 300) }}
      >
        <ChevronDown className="animate-bounce" size={30} />
      </a>
    </section>
  );
}
