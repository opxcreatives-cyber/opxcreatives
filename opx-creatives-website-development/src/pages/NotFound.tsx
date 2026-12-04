import { Link } from '../lib/router';
import { ArrowUpRight } from '../components/ui';

export default function NotFound() {
  return (
    <section className="relative flex min-h-[80svh] items-center overflow-hidden pt-32 pb-24">
      <div className="bg-hero-glow pointer-events-none absolute inset-0" aria-hidden />
      <div className="container-x relative">
        <p className="label flex items-center gap-3">
          <span className="h-1.5 w-1.5 rounded-full bg-neon glow-dot" aria-hidden />
          <span className="text-neon">404</span>
          <span className="h-px w-8 bg-white/20" aria-hidden />
          Page not found
        </p>
        <h1 className="display-hero mt-7 max-w-[14ch] text-white">
          That cut <span className="text-neon-gradient">isn&apos;t in the timeline.</span>
        </h1>
        <p className="body-lg mt-7 max-w-md">The page you were looking for has moved or never existed. Everything else is still in place.</p>
        <div className="mt-9 flex flex-wrap items-center gap-6">
          <Link to="/" className="btn btn-neon">
            Back to home
            <ArrowUpRight />
          </Link>
          <Link to="/work" className="link-editorial">
            Explore our work
          </Link>
        </div>
      </div>
    </section>
  );
}
