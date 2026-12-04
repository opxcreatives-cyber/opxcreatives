import { Suspense, lazy, type CSSProperties } from 'react';
import { Link } from '../../lib/router';
import { useTimecode } from '../../lib/hooks';
import { ArrowDown, ArrowUpRight, Magnetic } from '../ui';

/* The 3D object is split out so it never delays the first paint. */
const GlossyBlob = lazy(() => import('../GlossyBlob'));

const delay = (ms: number) => ({ '--hero-delay': `${ms}ms` }) as CSSProperties;

export function Hero() {
  const timecode = useTimecode();

  return (
    <section className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden pt-28 pb-24 md:pt-32 md:pb-28" aria-labelledby="hero-heading">
      {/* Animated background layers */}
      <div className="bg-hero-glow absolute inset-0" aria-hidden />
      <div className="bg-grid absolute inset-0" aria-hidden />
      <Suspense fallback={null}>
        <GlossyBlob />
      </Suspense>
      {/* Vignette keeps the headline readable over the object */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_62%_50%_at_50%_44%,rgba(5,5,5,0.56),transparent_74%)]" aria-hidden />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-ink to-transparent" aria-hidden />

      <div className="container-x relative z-10 flex flex-col items-center text-center">
        <div className="pill hero-fade-in" style={delay(80)}>
          <span className="h-1.5 w-1.5 rounded-full bg-neon glow-dot animate-pulse-dot" aria-hidden />
          Creative production studio
        </div>

        <h1 id="hero-heading" className="display-hero hero-shadow mt-7 text-white">
          <span className="block overflow-hidden py-[0.07em]">
            <span className="line-rise" style={{ '--rise-delay': '140ms' } as CSSProperties}>
              We don&apos;t follow trends.
            </span>
          </span>
          <span className="block overflow-hidden py-[0.07em]">
            <span className="line-rise" style={{ '--rise-delay': '290ms' } as CSSProperties}>
              We <span className="text-neon-gradient">edit</span> them.
            </span>
          </span>
        </h1>

        <p className="body-lg hero-shadow hero-fade-up mt-7 max-w-xl text-white/85" style={delay(540)}>
          We turn ideas into impactful visuals through creative storytelling, strategic editing and motion design.
        </p>

        <div className="hero-fade-up mt-9 flex w-full flex-col items-center gap-5 sm:w-auto sm:flex-row sm:gap-8" style={delay(700)}>
          <Magnetic className="w-full sm:w-auto">
            <Link to="/contact" className="btn btn-neon w-full sm:w-auto">
              Let&apos;s work together
              <ArrowUpRight />
            </Link>
          </Magnetic>
          <Link to="/work" className="link-editorial">
            Explore our work
            <ArrowDown />
          </Link>
        </div>
      </div>

      {/* Editorial corner details */}
      <div className="container-x pointer-events-none absolute inset-x-0 bottom-7 z-10 hidden items-end justify-between md:flex" aria-hidden>
        <div className="label flex items-center gap-2.5">
          <span className="h-1.5 w-1.5 rounded-full bg-neon animate-pulse-dot" />
          Rec
          <span className="text-white/60">{timecode}</span>
        </div>
        <div className="label">Create. Edit. Inspire.</div>
      </div>

      <Link
        to="/?s=showcase"
        aria-label="Scroll to the short video showcase"
        className="label absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-white/70 transition-colors hover:text-neon md:bottom-7"
      >
        <span className="hidden md:inline">Scroll</span>
        <span className="bounce-down">
          <ArrowDown />
        </span>
      </Link>
    </section>
  );
}
