import { Instagram, Mail, MapPin, Heart } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-temple-800 bg-temple-950 py-14">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col items-center gap-8 text-center">
          <a href="#home" className="flex items-center gap-3">
            <img
              src="/nritya-sash-logo.png"
              alt="Nritya Sash Studio logo"
              className="h-14 w-14 rounded-full object-cover ring-1 ring-sandal-400/60"
            />
            <span className="text-left leading-tight">
              <span className="block font-display text-2xl text-temple-100">Nritya Sash Studio</span>
              <span className="block text-[0.6rem] uppercase tracking-widest2 text-sandal-400">
                Rooted in Tradition
              </span>
            </span>
          </a>

          <nav className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
            {[
              ['about', 'About'],
              ['classes', 'Classes'],
              ['journey', 'The Journey'],
              ['gallery', 'Gallery'],
              ['contact', 'Contact'],
            ].map(([href, label]) => (
              <a
                key={href}
                href={`#${href}`}
                className="text-xs uppercase tracking-[0.18em] text-temple-300 transition-colors hover:text-sandal-300"
              >
                {label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <a
              href="https://www.instagram.com/nritya_sash_studio/"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-temple-700 text-temple-300 transition-all hover:border-sandal-400 hover:text-sandal-300"
            >
              <Instagram size={16} />
            </a>
            <a
              href="mailto:nrityasashstudio@gmail.com"
              aria-label="Email"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-temple-700 text-temple-300 transition-all hover:border-sandal-400 hover:text-sandal-300"
            >
              <Mail size={16} />
            </a>
            <a
              href="https://www.youtube.com/@nrityasashstudio"
              target="_blank"
              rel="noreferrer"
              aria-label="YouTube"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-temple-700 text-temple-300 transition-all hover:border-sandal-400 hover:text-sandal-300"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8zM9.6 15.6V8.4L15.8 12z" />
              </svg>
            </a>
          </div>

          <div className="gold-line h-px w-48 opacity-60" />

          <p className="flex flex-wrap items-center justify-center gap-2 text-xs font-light text-temple-400">
            <MapPin size={12} className="text-sandal-500" />
            Whitby, Durham Region · Greater Toronto Area, Canada
          </p>
          <p className="flex items-center gap-1.5 text-xs font-light text-temple-500">
            Crafted with <Heart size={11} className="text-maroon-400" fill="currentColor" /> for Odissi
            · Nritya Sash Studio · {new Date().getFullYear()}
          </p>
        </div>
      </div>
    </footer>
  );
}
