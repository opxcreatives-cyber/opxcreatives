import { useMemo } from 'react';
import { Link } from '../../lib/router';
import { PILLARS } from '../../data/services';
import { ArrowUpRight, Reveal, SectionLabel } from '../ui';

/** Decorative edit timeline: tracks, clips and a sweeping neon playhead. */
function TimelineMotif() {
  const bars = useMemo(
    () =>
      Array.from({ length: 58 }, (_, i) => {
        const wave = Math.sin(i * 0.55) * 0.5 + 0.5;
        const jitter = ((i * 37) % 19) / 19;
        return Math.round(14 + wave * 48 + jitter * 26);
      }),
    [],
  );

  return (
    <div className="card p-5 sm:p-7" aria-hidden>
      <div className="flex items-center justify-between gap-4">
        <span className="label">Sequence 01 — rough cut → final</span>
        <span className="label text-neon">24 fps</span>
      </div>

      <div className="relative mt-6">
        <div className="relative">
          {/* playhead */}
          <div className="playhead pointer-events-none absolute -top-3 bottom-[-6px] z-10 w-px bg-neon shadow-[0_0_14px_2px_rgba(200,255,0,0.7)]">
            <span className="absolute -left-[5px] -top-1 h-0 w-0 border-x-[5px] border-t-[7px] border-x-transparent border-t-neon" />
          </div>

          <div className="mb-2 flex justify-between pl-9 font-mono text-[0.55rem] tracking-[0.16em] text-white/35">
          <span>00:00</span>
          <span>00:05</span>
          <span>00:10</span>
          <span>00:15</span>
          <span>00:20</span>
        </div>

        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <span className="w-6 font-mono text-[0.6rem] tracking-[0.14em] text-white/40">V2</span>
            <div className="flex h-7 flex-1 gap-1.5">
              <span className="clip flex-[2]" />
              <span className="clip clip-neon flex-[3]" />
              <span className="clip flex-[1]" />
              <span className="clip flex-[2]" />
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="w-6 font-mono text-[0.6rem] tracking-[0.14em] text-white/40">V1</span>
            <div className="flex h-11 flex-1 gap-1.5">
              <span className="clip flex-[3]" />
              <span className="clip flex-[2]" />
              <span className="clip clip-neon flex-[4]" />
              <span className="clip flex-[2]" />
              <span className="clip flex-[1]" />
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="w-6 font-mono text-[0.6rem] tracking-[0.14em] text-white/40">A1</span>
            <div className="flex h-9 flex-1 items-center gap-[2px] overflow-hidden rounded-lg border border-white/8 bg-white/[0.03] px-2">
              {bars.map((height, index) => (
                <span
                  key={index}
                  className={`w-[2px] shrink-0 rounded-full ${index > 20 && index < 34 ? 'bg-neon' : 'bg-white/30'}`}
                  style={{ height: `${height}%` }}
                />
              ))}
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="w-6 font-mono text-[0.6rem] tracking-[0.14em] text-white/40">A2</span>
            <div className="flex h-7 flex-1 gap-1.5">
              <span className="clip flex-[1]" />
              <span className="clip flex-[4]" />
              <span className="clip flex-[2]" />
            </div>
          </div>
        </div>
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-white/8 pt-4">
          <span className="label">Cut on the beat. Hold on the silence.</span>
          <span className="label text-white/50">00:00:14:08</span>
        </div>
      </div>
    </div>
  );
}

export function Intro() {
  return (
    <section className="section hairline-t" aria-labelledby="intro-heading">
      <div className="container-x">
        <Reveal>
          <SectionLabel index="01">Philosophy</SectionLabel>
        </Reveal>

        <Reveal delay={80}>
          <h2 id="intro-heading" className="display-xl mt-7 text-white">
            Good content gets attention. <span className="text-neon-gradient">Great creative</span> gets remembered.
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-12 lg:mt-20 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-6 lg:col-span-5">
            <Reveal delay={120}>
              <p className="body-lg">
                Attention is cheap. It is bought with volume, hooks and noise — and it is gone by the next scroll. Memory is different. Memory is
                built in the edit: the rhythm of a cut, the weight of a title, the silence before the drop.
              </p>
            </Reveal>
            <Reveal delay={200}>
              <p className="body-lg">
                OPX Creatives helps brands say less and mean more. We take raw footage and raw ideas and shape them into cinematic stories with a
                point of view — work that does not just stop the scroll, it stays after it.
              </p>
            </Reveal>
            <Reveal delay={280}>
              <Link to="/about" className="link-editorial">
                Our philosophy
                <ArrowUpRight />
              </Link>
            </Reveal>
          </div>

          <Reveal delay={160} className="lg:col-span-7">
            <TimelineMotif />
          </Reveal>
        </div>

        <div className="mt-16 grid gap-8 sm:grid-cols-3 lg:mt-24">
          {PILLARS.map((pillar, index) => (
            <Reveal key={pillar.title} delay={index * 90} className="border-t border-white/10 pt-6">
              <p className="label text-neon">0{index + 1}</p>
              <h3 className="display-md mt-4 uppercase text-white">{pillar.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-mute">{pillar.description}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
