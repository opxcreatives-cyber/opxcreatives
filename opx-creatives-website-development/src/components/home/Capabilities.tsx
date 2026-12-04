import { Link } from '../../lib/router';
import { CAPABILITIES } from '../../data/services';
import { CapabilityIcon } from '../ServiceIcons';
import { ArrowRight, ArrowUpRight, Reveal, SectionLabel, SpotlightCard } from '../ui';

export function Capabilities() {
  return (
    <section className="section hairline-t" aria-labelledby="capabilities-heading">
      <div className="container-x">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <Reveal>
              <SectionLabel index="04">Capabilities</SectionLabel>
            </Reveal>
            <Reveal delay={80}>
              <h2 id="capabilities-heading" className="display-xl mt-7 text-white">
                Four ways we shape <span className="text-neon-gradient">the story.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={160} className="lg:col-span-4 lg:justify-self-end">
            <Link to="/services" className="link-editorial">
              All services
              <ArrowUpRight />
            </Link>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:gap-6">
          {CAPABILITIES.map((capability, index) => (
            <Reveal key={capability.index} delay={index * 90}>
              <SpotlightCard className="group flex h-full flex-col p-6 sm:p-7">
                <div className="flex items-start justify-between">
                  <span className="label text-neon">{capability.index}</span>
                  <span className="grid h-14 w-14 place-items-center rounded-2xl border border-white/10 bg-white/[0.03] transition-colors duration-500 group-hover:border-neon/50 group-hover:bg-neon/[0.06]">
                    <CapabilityIcon kind={capability.icon} />
                  </span>
                </div>

                <h3 className="display-md mt-10 uppercase text-white">{capability.title}</h3>
                <p className="mt-4 text-sm leading-relaxed text-mute">{capability.description}</p>

                <div className="mt-auto pt-6">
                  <p className="flex items-start gap-2.5 border-t border-white/8 pt-5 text-sm leading-relaxed text-white/85">
                    <ArrowRight className="mt-1 shrink-0 text-neon transition-transform duration-500 ease-expo group-hover:translate-x-1" />
                    <span>{capability.benefit}</span>
                  </p>
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
