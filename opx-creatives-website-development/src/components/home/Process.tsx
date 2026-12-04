import { PROCESS } from '../../data/services';
import { Reveal, SectionLabel } from '../ui';

export function Process() {
  return (
    <section className="section hairline-t bg-ink-2/70" aria-labelledby="process-heading">
      <div className="container-x">
        <Reveal>
          <SectionLabel index="05">Process</SectionLabel>
        </Reveal>
        <Reveal delay={80}>
          <h2 id="process-heading" className="display-xl mt-7 max-w-[15ch] text-white">
            From raw ideas to <span className="text-neon-gradient">final frames.</span>
          </h2>
        </Reveal>

        {/* Horizontal timeline on desktop, vertical on mobile */}
        <Reveal delay={160} className="relative mt-14 lg:mt-20">
          <div className="pointer-events-none absolute top-[7px] bottom-2 left-[7px] w-px bg-white/12 md:right-0 md:bottom-auto md:left-0 md:h-px md:w-full" aria-hidden>
            <span className="process-line-fill-y block h-full w-full bg-neon shadow-[0_0_14px_1px_rgba(200,255,0,0.7)] md:hidden" />
            <span className="process-line-fill hidden h-full w-full bg-neon shadow-[0_0_14px_1px_rgba(200,255,0,0.7)] md:block" />
          </div>

          <ol className="grid gap-10 md:grid-cols-4 md:gap-8">
            {PROCESS.map((step) => (
              <li key={step.index} className="process-step group relative pl-9 md:pl-0 md:pt-10">
                <span
                  className="process-node absolute top-1 left-0 h-3.5 w-3.5 rounded-full md:top-0"
                  aria-hidden
                />
                <p className="font-mono text-[0.7rem] tracking-[0.22em] text-neon">{step.index}</p>
                <h3 className="display-md mt-3 uppercase text-white">{step.title}</h3>
                <p className="mt-3 max-w-xs text-sm leading-relaxed text-mute">{step.description}</p>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
