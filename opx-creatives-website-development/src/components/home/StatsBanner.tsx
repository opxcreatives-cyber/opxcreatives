import { useRef } from 'react';
import { studio, type Stat } from '../../data/studio';
import { useCountUp, useInView } from '../../lib/hooks';
import { Reveal, SectionLabel } from '../ui';

function StatItem({ stat, active }: { stat: Stat; active: boolean }) {
  const hasValue = stat.value !== null;
  const counted = useCountUp(stat.value ?? 0, active && hasValue);
  return (
    <div className="border-t border-white/12 pt-5">
      <div className="flex items-end" style={{ height: 'clamp(2.8rem, 5.6vw, 5.4rem)' }}>
        {hasValue ? (
          <p className="font-bold leading-none tracking-[-0.045em] text-neon" style={{ fontSize: 'clamp(2.8rem, 5.6vw, 5.4rem)' }}>
            {counted.toLocaleString('en-US')}
            {stat.suffix ?? ''}
          </p>
        ) : (
          /* Empty slot: a quiet line instead of an invented number. */
          <span className="mb-3 block h-[3px] w-14 bg-white/25" aria-hidden />
        )}
      </div>
      <p className="label mt-5 text-white">{stat.label}</p>
      <p className="label mt-2.5 flex items-center gap-2 text-[0.6rem] text-white/50">
        <span className={`h-1 w-1 rounded-full ${hasValue ? 'bg-neon' : 'bg-white/40'}`} aria-hidden />
        {hasValue ? stat.note ?? 'Verified' : 'Awaiting verified data'}
      </p>
    </div>
  );
}

export function StatsBanner() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);

  return (
    <section className="relative overflow-hidden border-y border-white/10 bg-ink-2 py-20 md:py-28" aria-labelledby="stats-heading">
      <div className="glow-line absolute inset-x-0 top-0" aria-hidden />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_95%_at_50%_0%,rgba(200,255,0,0.13),transparent_72%)]" aria-hidden />
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-60" aria-hidden />

      <div className="container-x relative">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <Reveal>
              <SectionLabel index="06">By the numbers</SectionLabel>
            </Reveal>
            <Reveal delay={80}>
              <h2 id="stats-heading" className="display-lg mt-6 text-white">
                We only count what&apos;s <span className="text-neon-gradient">verified.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={160} className="lg:col-span-5 lg:col-start-8">
            <p className="body-lg">
              Studio metrics are published here once they can be verified. No estimates, no inflated numbers — an empty slot is more honest than
              an invented one.
            </p>
          </Reveal>
        </div>

        <div ref={ref} className="mt-14 grid grid-cols-2 gap-x-6 gap-y-10 lg:mt-20 lg:grid-cols-4 lg:gap-x-8">
          {studio.stats.map((stat) => (
            <StatItem key={stat.label} stat={stat} active={inView} />
          ))}
        </div>
      </div>

      <div className="glow-line absolute inset-x-0 bottom-0" aria-hidden />
    </section>
  );
}
