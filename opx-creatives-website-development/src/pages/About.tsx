import { PILLARS, PRINCIPLES } from '../data/services';
import { PageHeader } from '../components/PageHeader';
import { FinalCTA } from '../components/home/FinalCTA';
import { LogoMark, Reveal, SectionLabel, SpotlightCard } from '../components/ui';

const SWATCHES = [
  { hex: '#050505', name: 'Ink' },
  { hex: '#0B0D0A', name: 'Ink 02' },
  { hex: '#C8FF00', name: 'Neon' },
  { hex: '#FFFFFF', name: 'White' },
  { hex: '#A1A1A1', name: 'Mute' },
];

export default function About() {
  return (
    <>
      <PageHeader
        large
        label="About"
        title={
          <>
            Create. <span className="text-neon-gradient">Edit.</span> Inspire.
          </>
        }
      >
        <p className="body-lg">
          OPX Creatives is a creative production studio. We turn ideas into impactful visuals through creative storytelling, strategic editing and
          motion design.
        </p>
      </PageHeader>

      {/* Philosophy */}
      <section className="section hairline-t" aria-labelledby="philosophy-heading">
        <div className="container-x">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <Reveal>
                <SectionLabel index="01">Philosophy</SectionLabel>
              </Reveal>
              <Reveal delay={80}>
                <h2 id="philosophy-heading" className="display-xl mt-7 text-white">
                  We don&apos;t follow trends. <span className="text-neon-gradient">We edit them.</span>
                </h2>
              </Reveal>
            </div>
            <div className="space-y-6 lg:col-span-5 lg:col-start-8">
              <Reveal delay={120}>
                <p className="body-lg">
                  A trend is what everyone is already doing. Editing a trend means taking what works and finding the version only you could make —
                  the cut, the angle, the silence that makes people look twice.
                </p>
              </Reveal>
              <Reveal delay={200}>
                <p className="body-lg">
                  That is what a production studio is for. Not to chase attention, but to shape it: to decide what is said, what is left out, and
                  what the audience remembers when the screen goes dark.
                </p>
              </Reveal>
            </div>
          </div>

          <div className="mt-16 grid gap-6 lg:grid-cols-12">
            <Reveal delay={100} as="figure" className="lg:col-span-7">
              <div className="overflow-hidden rounded-[28px] border border-white/8 bg-ink-2">
                <img
                  src="assets/images/studio-timeline.jpg"
                  alt="Close-up of a video editing timeline on a screen"
                  loading="lazy"
                  decoding="async"
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
              <figcaption className="label mt-4 leading-[1.8]">
                Representative imagery — the studio&apos;s own photography can replace this file in <span className="text-white">assets/images/</span>
              </figcaption>
            </Reveal>
            <Reveal delay={200} as="figure" className="lg:col-span-5">
              <div className="h-full overflow-hidden rounded-[28px] border border-white/8 bg-ink-2">
                <img
                  src="assets/images/studio-set.jpg"
                  alt="Silhouette of a camera operator on a dark film set"
                  loading="lazy"
                  decoding="async"
                  className="h-full min-h-[280px] w-full object-cover"
                />
              </div>
              <figcaption className="label mt-4">Representative imagery</figcaption>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Pillars */}
      <section className="section hairline-t bg-ink-2/70" aria-labelledby="pillars-heading">
        <div className="container-x">
          <Reveal>
            <SectionLabel index="02">What we stand for</SectionLabel>
          </Reveal>
          <Reveal delay={80}>
            <h2 id="pillars-heading" className="display-xl mt-7 text-white">
              Three words. <span className="text-neon-gradient">One standard.</span>
            </h2>
          </Reveal>

          <div className="mt-14 grid gap-5 lg:mt-20 lg:grid-cols-3">
            {PILLARS.map((pillar, index) => (
              <Reveal key={pillar.title} delay={index * 90}>
                <SpotlightCard className="group h-full p-8">
                  <p className="label text-neon">0{index + 1}</p>
                  <h3 className="display-lg mt-10 uppercase text-white">{pillar.title}</h3>
                  <p className="body-lg mt-5">{pillar.description}</p>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Working approach */}
      <section className="section hairline-t" aria-labelledby="approach-heading">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal>
              <SectionLabel index="03">Working approach</SectionLabel>
            </Reveal>
            <Reveal delay={80}>
              <h2 id="approach-heading" className="display-lg mt-7 text-white">
                How we <span className="text-neon-gradient">work.</span>
              </h2>
            </Reveal>
            <Reveal delay={160}>
              <p className="body-lg mt-6">
                Four principles we hold to on every project, whether it is a fifteen-second reel or a feature-length cut.
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            {PRINCIPLES.map((principle, index) => (
              <Reveal key={principle.index} delay={index * 80} className="hairline-t py-7 first:border-t-0 first:pt-0">
                <p className="label text-neon">{principle.index}</p>
                <h3 className="display-md mt-3 uppercase text-white">{principle.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-mute">{principle.description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Studio identity */}
      <section className="section hairline-t bg-ink-2/70" aria-labelledby="identity-heading">
        <div className="container-x">
          <Reveal>
            <SectionLabel index="04">Studio identity</SectionLabel>
          </Reveal>
          <Reveal delay={80}>
            <h2 id="identity-heading" className="display-lg mt-7 text-white">
              Black, white and <span className="text-neon-gradient">one loud green.</span>
            </h2>
          </Reveal>

          <div className="mt-12 grid gap-5 lg:mt-16 lg:grid-cols-12">
            <Reveal delay={100} className="lg:col-span-5">
              <div className="card h-full p-7">
                <p className="label">Colour</p>
                <div className="mt-6 grid grid-cols-5 gap-3">
                  {SWATCHES.map((swatch) => (
                    <div key={swatch.hex}>
                      <div className="aspect-square w-full rounded-2xl border border-white/14" style={{ backgroundColor: swatch.hex }} />
                      <p className="label mt-3 text-[0.58rem]">{swatch.name}</p>
                      <p className="mt-1 font-mono text-[0.6rem] text-white/50">{swatch.hex}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={180} className="lg:col-span-4">
              <div className="card h-full p-7">
                <p className="label">Typography</p>
                <p className="mt-6 text-[5.5rem] font-bold leading-none tracking-[-0.05em] text-white">Aa</p>
                <p className="mt-4 text-xl font-medium text-white">Space Grotesk</p>
                <p className="label mt-2">Display and body</p>
                <p className="mt-6 font-mono text-xs tracking-[0.2em] text-mute">JETBRAINS MONO — LABELS</p>
              </div>
            </Reveal>

            <Reveal delay={260} className="lg:col-span-3">
              <div className="card flex h-full flex-col justify-between p-7">
                <p className="label">Mark</p>
                <div className="my-8 grid place-items-center">
                  <LogoMark className="h-28 w-28 text-neon" />
                </div>
                <p className="text-sm leading-relaxed text-mute">A record light inside a cut ring: always rolling, always editing.</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
