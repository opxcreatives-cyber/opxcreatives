import { Link } from '../lib/router';
import { studio } from '../data/studio';
import { SERVICES } from '../data/services';
import { ArrowUpRight } from './ui';

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden border-t border-white/8 bg-ink-2 pt-20 md:pt-28">
      <div className="bg-section-glow pointer-events-none absolute inset-0" aria-hidden />

      <div className="container-x relative">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="display-md uppercase">
              We don&apos;t follow trends.
              <br />
              <span className="text-neon-gradient">We edit them.</span>
            </p>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-mute">
              Creative production studio. {studio.philosophy.toLowerCase().replace(/(^|\.\s+)\w/g, (letter) => letter.toUpperCase())}
            </p>
            <a
              href={`mailto:${studio.email}`}
              className="group mt-8 inline-flex items-center gap-2 text-base font-medium text-white transition-colors hover:text-neon"
            >
              {studio.email}
              <ArrowUpRight className="transition-transform duration-500 ease-expo group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            {studio.location ? <p className="label mt-3">{studio.location}</p> : null}
          </div>

          <nav className="lg:col-span-2" aria-label="Footer">
            <h2 className="label text-white/60">Menu</h2>
            <ul className="mt-5 space-y-3 text-sm">
              <li><Link to="/" className="text-mute transition-colors hover:text-neon">Home</Link></li>
              <li><Link to="/work" className="text-mute transition-colors hover:text-neon">Work</Link></li>
              <li><Link to="/services" className="text-mute transition-colors hover:text-neon">Services</Link></li>
              <li><Link to="/about" className="text-mute transition-colors hover:text-neon">About</Link></li>
              <li><Link to="/contact" className="text-mute transition-colors hover:text-neon">Contact</Link></li>
            </ul>
          </nav>

          <nav className="lg:col-span-3" aria-label="Services">
            <h2 className="label text-white/60">Services</h2>
            <ul className="mt-5 space-y-3 text-sm">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <Link to={`/services?s=${service.id}`} className="text-mute transition-colors hover:text-neon">
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-2">
            <h2 className="label text-white/60">Start</h2>
            <p className="mt-5 text-sm leading-relaxed text-mute">Have an idea? Tell us what you are making.</p>
            <Link to="/contact" className="btn btn-ghost mt-5 px-5! py-3! text-[0.7rem]!">
              Start a project
              <ArrowUpRight />
            </Link>
            {studio.socials.length > 0 ? (
              <ul className="mt-7 space-y-2 text-sm">
                {studio.socials.map((social) => (
                  <li key={social.href}>
                    <a href={social.href} target="_blank" rel="noreferrer" className="text-mute transition-colors hover:text-neon">
                      {social.label}
                    </a>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        </div>

        <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-white/8 pt-6">
          <p className="label">&copy; {year} OPX Creatives. All rights reserved.</p>
          <p className="label">Create. Edit. Inspire.</p>
        </div>
      </div>

      {/* Oversized wordmark */}
      <div className="relative mt-10 select-none overflow-hidden px-2 text-center md:mt-14" aria-hidden>
        <p className="font-bold uppercase leading-[0.82] tracking-[-0.055em] text-white" style={{ fontSize: 'min(12.2vw, 12rem)' }}>
          OPX <span className="text-outline">CREATIVES</span>
        </p>
      </div>
    </footer>
  );
}
