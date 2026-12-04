import { Link } from '../../lib/router';
import { ArrowUpRight, Magnetic, Marquee, Reveal } from '../ui';

const WORDS = ['Create.', 'Edit.', 'Inspire.', 'We don’t follow trends.', 'We edit them.'];

/** The one bright moment: the only place where neon becomes the background. */
export function FinalCTA() {
  return (
    <section className="relative overflow-hidden bg-neon text-ink" aria-labelledby="cta-heading">
      <div className="border-b border-black/15 py-4" aria-hidden>
        <Marquee>
          {WORDS.map((word) => (
            <span key={word} className="display-md flex items-center gap-12 uppercase text-black/85">
              {word}
              <span className="h-2 w-2 rounded-full bg-black" />
            </span>
          ))}
        </Marquee>
      </div>

      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_70%_at_88%_100%,rgba(0,0,0,0.16),transparent_70%)]" aria-hidden />

      <div className="container-x relative py-24 md:py-36">
        <Reveal>
          <p className="label flex items-center gap-3 text-black/75">
            <span className="h-1.5 w-1.5 rounded-full bg-black" aria-hidden />
            08
            <span className="h-px w-8 bg-black/30" aria-hidden />
            Start
          </p>
        </Reveal>

        <Reveal delay={80}>
          <h2 id="cta-heading" className="display-hero mt-7 text-black">
            Have an idea?
            <br />
            Let&apos;s make it matter.
          </h2>
        </Reveal>

        <Reveal delay={160} className="mt-10 flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:gap-10">
          <Magnetic>
            <Link to="/contact" className="btn btn-dark">
              Start a project
              <ArrowUpRight />
            </Link>
          </Magnetic>
          <p className="max-w-sm text-sm leading-relaxed text-black/80">
            Tell us what you are making. We will tell you how we can make it matter.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
