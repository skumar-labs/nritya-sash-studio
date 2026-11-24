import { useEffect, useState } from 'react';
import { Menu, X, Instagram, Mail } from 'lucide-react';

const links = [
  { href: '#about', label: 'About' },
  { href: '#classes', label: 'Classes' },
  { href: '#journey', label: 'The Journey' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#contact', label: 'Contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-temple-950/90 backdrop-blur-md shadow-lg shadow-black/30 py-3'
          : 'bg-transparent py-6'
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-10">
        <a href="#home" className="group flex items-center gap-3">
          <img
            src="/nritya-sash-logo.png"
            alt="Nritya Sash Studio logo"
            className="h-12 w-12 rounded-full object-cover ring-1 ring-sandal-400/60 transition-transform duration-500 group-hover:rotate-[360deg]"
          />
          <span className="leading-tight">
            <span className="block font-display text-xl tracking-wide text-temple-100">
              Nritya Sash
            </span>
            <span className="block text-[0.6rem] uppercase tracking-widest2 text-sandal-400">
              Odissi Dance Studio
            </span>
          </span>
        </a>

        <div className="hidden items-center gap-8 lg:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="relative text-sm uppercase tracking-[0.18em] text-temple-200 transition-colors duration-300 hover:text-sandal-300 after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-sandal-400 after:transition-all after:duration-300 hover:after:w-full"
            >
              {l.label}
            </a>
          ))}
          <a
            href="https://www.instagram.com/nritya_sash_studio/"
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
            className="text-temple-200 transition-colors hover:text-sandal-300"
          >
            <Instagram size={18} />
          </a>
          <a
            href="#contact"
            className="rounded-full border border-sandal-400/70 px-5 py-2 text-sm uppercase tracking-[0.18em] text-sandal-300 transition-all duration-300 hover:bg-sandal-400 hover:text-temple-950"
          >
            Book a Class
          </a>
        </div>

        <button
          className="text-temple-100 lg:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </nav>

      <div
        className={`overflow-hidden bg-temple-950/95 backdrop-blur-md transition-all duration-500 lg:hidden ${
          open ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="flex flex-col gap-1 px-6 py-4">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="rounded px-2 py-3 text-sm uppercase tracking-[0.18em] text-temple-200 transition-colors hover:bg-temple-900 hover:text-sandal-300"
            >
              {l.label}
            </a>
          ))}
          <a
            href="https://www.instagram.com/nritya_sash_studio/"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 rounded px-2 py-3 text-sm uppercase tracking-[0.18em] text-temple-200 hover:text-sandal-300"
          >
            <Instagram size={16} /> Instagram
          </a>
          <a
            href="mailto:nrityasashstudio@gmail.com"
            className="flex items-center gap-2 rounded px-2 py-3 text-sm uppercase tracking-[0.18em] text-temple-200 hover:text-sandal-300"
          >
            <Mail size={16} /> Email
          </a>
        </div>
      </div>
    </header>
  );
}
