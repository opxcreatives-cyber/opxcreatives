import { Link } from '../../lib/router';
import { studio } from '../../data/studio';
import { ArrowUpRight, Reveal, SectionLabel, SpotlightCard } from '../ui';

const INVITATIONS = [
  {
    title: 'Brands with a point of view',
    description: 'You know what you stand for, and you want content that sounds like you — not like everyone else in the feed.',
  },
  {
    title: 'Founders who care about craft',
    description: 'You notice the cut, the type and the sound, and you want a partner who notices them too.',
  },
  {
    title: 'Agencies who need a production partner',
    description: 'You have the strategy and the client. We bring the edit, the motion and the finish.',
  },
];

/**
 * Genuine testimonials are rendered when the studio supplies them.
 * With none on file, the section becomes an invitation to collaborate —
 * never a placeholder quote.
 */
export function Testimonials() {
  const testimonials = studio.testimonials;

  if (testimonials.length === 0) {
    return (
      <section className="section" aria-labelledby="collaboration-heading">
        <div className="container-x">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <Reveal>
                <SectionLabel index="07">Collaboration</SectionLabel>
              </Reveal>
              <Reveal delay={80}>
                <h2 id="collaboration-heading" className="display-xl mt-7 text-white">
                  We&apos;d rather earn <span className="text-neon-gradient">the quote.</span>
                </h2>
              </Reveal>
            </div>
            <Reveal delay={160} className="lg:col-span-5">
              <p className="body-lg">
                We do not publish borrowed praise. When a partner says something worth quoting, it will live here — with their name on it. Until
                then, the work has to do the talking.
              </p>
              <Link to="/contact" className="btn btn-ghost mt-8">
                Start a conversation
                <ArrowUpRight />
              </Link>
            </Reveal>
          </div>

          <div className="mt-14 grid gap-5 md:grid-cols-3 lg:mt-20">
            {INVITATIONS.map((invitation, index) => (
              <Reveal key={invitation.title} delay={index * 90}>
                <SpotlightCard className="group h-full p-7">
                  <p className="label text-neon">Looking for</p>
                  <h3 className="display-md mt-6 uppercase text-white">{invitation.title}</h3>
                  <p className="mt-4 text-sm leading-relaxed text-mute">{invitation.description}</p>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="section" aria-labelledby="testimonials-heading">
      <div className="container-x">
        <Reveal>
          <SectionLabel index="07">Client words</SectionLabel>
        </Reveal>
        <Reveal delay={80}>
          <h2 id="testimonials-heading" className="display-xl mt-7 text-white">
            Said by the <span className="text-neon-gradient">people we work with.</span>
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <Reveal key={`${testimonial.name}-${index}`} delay={index * 90}>
              <figure className="card flex h-full flex-col p-7">
                <blockquote className="text-lg leading-relaxed text-white">&ldquo;{testimonial.quote}&rdquo;</blockquote>
                <figcaption className="mt-auto border-t border-white/8 pt-5">
                  <p className="font-medium text-white">{testimonial.name}</p>
                  <p className="label mt-2">
                    {testimonial.role}
                    {testimonial.company ? ` — ${testimonial.company}` : ''}
                  </p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
