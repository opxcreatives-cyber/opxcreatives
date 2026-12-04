import { SERVICES } from '../data/services';
import { PageHeader } from '../components/PageHeader';
import { Process } from '../components/home/Process';
import { FinalCTA } from '../components/home/FinalCTA';
import { ArrowRight, Reveal } from '../components/ui';

export default function Services() {
  return (
    <>
      <PageHeader
        label="Services"
        title={
          <>
            Everything between the idea and the <span className="text-neon-gradient">final frame.</span>
          </>
        }
      >
        <p className="body-lg">
          Eight services, one standard: the work has to earn the viewer&apos;s time. Every project is scoped around what the video needs to
          achieve, not around a template.
        </p>
      </PageHeader>

      <section aria-label="Services list">
        <div className="container-x">
          {SERVICES.map((service) => (
            <Reveal key={service.id} as="article" className="hairline-t py-12 md:py-16">
              <div id={service.id} className="grid scroll-mt-24 gap-8 lg:grid-cols-12">
                <div className="lg:col-span-2">
                  <span className="label text-neon">{service.index}</span>
                </div>

                <div className="lg:col-span-5">
                  <h2 className="display-lg uppercase text-white">{service.title}</h2>
                  <p className="mt-4 text-lg leading-snug text-white/90">{service.summary}</p>
                  <p className="body-lg mt-5">{service.description}</p>
                </div>

                <div className="lg:col-span-4 lg:col-start-9">
                  <p className="label">Deliverables</p>
                  <ul className="mt-4 space-y-2.5">
                    {service.deliverables.map((deliverable) => (
                      <li key={deliverable} className="flex items-start gap-3 text-sm leading-relaxed text-white/85">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-neon" aria-hidden />
                        {deliverable}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-7 flex items-start gap-2.5 border-t border-white/8 pt-5 text-sm leading-relaxed text-white">
                    <ArrowRight className="mt-1 shrink-0 text-neon" />
                    <span>{service.benefit}</span>
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <Process />
      <FinalCTA />
    </>
  );
}
