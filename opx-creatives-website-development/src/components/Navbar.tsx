import { useEffect, useRef, useState } from 'react';
import { Link, useRouter } from '../lib/router';
import { useScrollLock } from '../lib/hooks';
import { studio } from '../data/studio';
import { ArrowUpRight, LogoMark } from './ui';

const NAV = [
  { to: '/work', label: 'Work', index: '01' },
  { to: '/services', label: 'Services', index: '02' },
  { to: '/about', label: 'About', index: '03' },
  { to: '/contact', label: 'Contact', index: '04' },
];

export function Navbar() {
  const { route } = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const progressRef = useRef<HTMLDivElement>(null);
  useScrollLock(open);

  // Scroll state + thin reading-progress line.
  useEffect(() => {
    let raf = 0;
    const update = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${progress})`;
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  // Close the mobile menu on navigation and on Escape.
  useEffect(() => setOpen(false), [route.path, route.section]);
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-30 transition-colors duration-500 ${
          scrolled && !open ? 'border-b border-white/8 bg-ink/78 backdrop-blur-xl' : 'border-b border-transparent bg-transparent'
        }`}
      >
        <nav className="container-x flex h-20 items-center justify-between gap-6" aria-label="Primary">
          <Link to="/" className="group flex items-center gap-3" aria-label="OPX Creatives — home">
            <LogoMark className="text-neon transition-transform duration-500 group-hover:rotate-[-12deg]" />
            <span className="text-[1.02rem] font-bold tracking-[-0.03em] text-white">
              OPX <span className="font-normal text-white/75">CREATIVES</span>
            </span>
          </Link>

          <ul className="hidden items-center gap-9 lg:flex">
            {NAV.map((item) => {
              const active = route.path === item.to;
              return (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    aria-current={active ? 'page' : undefined}
                    className={`group relative flex items-baseline gap-2 py-2 text-sm font-medium transition-colors ${active ? 'text-white' : 'text-mute hover:text-white'}`}
                  >
                    <span className="font-mono text-[0.6rem] tracking-[0.2em] text-neon/85">{item.index}</span>
                    <span>{item.label}</span>
                    <span
                      className={`absolute inset-x-0 bottom-0 h-px origin-left bg-neon transition-transform duration-500 ease-expo ${
                        active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                      }`}
                      aria-hidden
                    />
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="hidden lg:block">
            <Link to="/contact" className="btn btn-neon px-5! py-3! text-[0.7rem]!">
              Let's work together
              <ArrowUpRight />
            </Link>
          </div>

          <button
            type="button"
            className="relative grid h-11 w-11 place-items-center rounded-full border border-white/14 text-white transition-colors hover:border-neon lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((value) => !value)}
          >
            <span className={`absolute h-px w-5 bg-current transition-transform duration-500 ease-expo ${open ? 'translate-y-0 rotate-45' : '-translate-y-1.5'}`} />
            <span className={`absolute h-px w-5 bg-current transition-transform duration-500 ease-expo ${open ? 'translate-y-0 -rotate-45' : 'translate-y-1.5'}`} />
          </button>
        </nav>

        <div
          ref={progressRef}
          className={`h-px w-full origin-left scale-x-0 bg-neon transition-opacity duration-500 ${scrolled && !open ? 'opacity-100' : 'opacity-0'}`}
          aria-hidden
        />
      </header>

      {/* Mobile navigation */}
      <div
        id="mobile-menu"
        className={`fixed inset-0 z-20 transition-[opacity,visibility] duration-500 lg:hidden ${open ? 'visible opacity-100' : 'invisible opacity-0'}`}
        aria-hidden={!open}
      >
        <div className="absolute inset-0 bg-ink/96 backdrop-blur-2xl" />
        <div className="bg-hero-glow absolute inset-0" />
        <div className="relative flex h-full flex-col justify-between overflow-y-auto px-6 pt-24 pb-8">
          <ul className="space-y-1">
            {NAV.map((item, index) => {
              const active = route.path === item.to;
              return (
                <li
                  key={item.to}
                  style={{ transitionDelay: `${open ? 90 + index * 60 : 0}ms` }}
                  className={`transition-[transform,opacity] duration-700 ease-expo ${open ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'}`}
                >
                  <Link
                    to={item.to}
                    tabIndex={open ? 0 : -1}
                    aria-current={active ? 'page' : undefined}
                    className={`display-lg flex items-baseline gap-4 py-2 ${active ? 'text-neon' : 'text-white'}`}
                  >
                    <span className="label text-neon">{item.index}</span>
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div
            style={{ transitionDelay: `${open ? 360 : 0}ms` }}
            className={`transition-[transform,opacity] duration-700 ease-expo ${open ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'}`}
          >
            <p className="label mb-3">{studio.tagline}</p>
            <Link to="/contact" tabIndex={open ? 0 : -1} className="btn btn-neon w-full">
              Let's work together
              <ArrowUpRight />
            </Link>
            <a href={`mailto:${studio.email}`} tabIndex={open ? 0 : -1} className="mt-4 block font-mono text-xs tracking-[0.12em] text-mute hover:text-neon">
              {studio.email}
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
