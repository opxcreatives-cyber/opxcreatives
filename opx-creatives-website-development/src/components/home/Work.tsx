import { useEffect, useMemo, useState } from 'react';
import { Link } from '../../lib/router';
import { uniqueCategories, useMedia, type MediaItem } from '../../lib/media';
import { useLightbox } from '../../lib/hooks';
import { VideoCard, VideoCardSkeleton } from '../VideoCard';
import { VideoModal } from '../VideoModal';
import { ArrowUpRight, Reveal, SectionLabel } from '../ui';

/** Honest caption for the media that is currently on screen. */
export function MediaNote({ items, className = '' }: { items: MediaItem[]; className?: string }) {
  const allSamples = items.length > 0 && items.every((item) => item.sample);
  const anySamples = items.some((item) => item.sample);
  if (!anySamples) return null;
  return (
    <p className={`label max-w-3xl leading-[1.9] ${className}`}>
      <span className="text-neon">Note</span>
      <span className="mx-2 text-white/30">/</span>
      {allSamples
        ? 'Format studies cut from licensed stock footage to show the studio’s editing approach. These are not client projects. Client work appears here as soon as it is added through the studio media system.'
        : 'Items tagged Sample are format studies cut from licensed stock footage, not client projects.'}
    </p>
  );
}

export function SelectedWork() {
  const { long, status } = useMedia();
  const items = useMemo(() => long.slice(0, 4), [long]);
  const lightbox = useLightbox();

  return (
    <section className="section hairline-t" aria-labelledby="work-heading">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Reveal>
              <SectionLabel index="02">Selected work</SectionLabel>
            </Reveal>
            <Reveal delay={80}>
              <h2 id="work-heading" className="display-xl mt-7 text-white">
                Work that holds <span className="text-neon-gradient">the frame.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={160}>
            <Link to="/work" className="link-editorial">
              View all work
              <ArrowUpRight />
            </Link>
          </Reveal>
        </div>

        {status === 'loading' ? (
          <div className="mt-12 grid gap-8 lg:mt-16 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <VideoCardSkeleton aspect="wide" />
            </div>
            <div className="lg:col-span-5 lg:mt-20">
              <VideoCardSkeleton aspect="wide" />
            </div>
          </div>
        ) : items.length === 0 ? (
          <Reveal className="mt-12">
            <div className="card p-10 text-center">
              <p className="label">No long-form pieces yet</p>
              <p className="body-lg mx-auto mt-4 max-w-md">
                Drop a video into <code className="font-mono text-white">assets/videos/long/</code>, run Update Media and it will appear here.
              </p>
            </div>
          </Reveal>
        ) : (
          <div className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-12 lg:gap-x-8 lg:gap-y-16">
            {items.map((item, index) => (
              <Reveal key={item.id} delay={(index % 2) * 120} className={index % 2 === 0 ? 'lg:col-span-7' : 'lg:col-span-5 lg:mt-20'}>
                <VideoCard item={item} index={index} aspect="wide" suspended={lightbox.isOpen} onOpen={() => lightbox.open(index)} />
              </Reveal>
            ))}
          </div>
        )}

        <Reveal delay={120} className="mt-12 lg:mt-16">
          <MediaNote items={items} />
        </Reveal>
      </div>

      <VideoModal items={items} index={lightbox.index} onClose={lightbox.close} onChange={lightbox.setIndex} aspect="wide" />
    </section>
  );
}

export function ShortShowcase() {
  const { short, status, source, generatedAt } = useMedia();
  const [filter, setFilter] = useState('all');
  const categories = useMemo(() => uniqueCategories(short), [short]);
  const items = useMemo(() => (filter === 'all' ? short : short.filter((item) => item.category === filter)), [short, filter]);
  const lightbox = useLightbox();

  // If the manifest changes and the active filter no longer exists, show everything.
  useEffect(() => {
    if (filter !== 'all' && !categories.some((category) => category.value === filter)) setFilter('all');
  }, [categories, filter]);

  const updated = generatedAt ? new Date(generatedAt).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) : null;

  return (
    <section id="showcase" className="section hairline-t bg-ink-2/70" aria-labelledby="showcase-heading">
      <div className="bg-section-glow pointer-events-none absolute inset-0" aria-hidden />
      <div className="container-x relative">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <Reveal>
              <SectionLabel index="03">Short form</SectionLabel>
            </Reveal>
            <Reveal delay={80}>
              <h2 id="showcase-heading" className="display-xl mt-7 text-white">
                Made for the scroll. <span className="text-neon-gradient">Built to stop it.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={160} className="lg:col-span-4">
            <p className="body-lg">Vertical edits, reels and shorts — cut for pace, sound and the first second. Hover to preview, click to watch.</p>
          </Reveal>
        </div>

        {categories.length > 1 ? (
          <Reveal delay={200} className="mt-10">
            <div className="flex flex-wrap gap-2.5" role="group" aria-label="Filter short videos by category">
              <button type="button" className="chip" aria-pressed={filter === 'all'} onClick={() => setFilter('all')}>
                All
                <span className="opacity-60">{short.length}</span>
              </button>
              {categories.map((category) => (
                <button key={category.value} type="button" className="chip" aria-pressed={filter === category.value} onClick={() => setFilter(category.value)}>
                  {category.label}
                  <span className="opacity-60">{category.count}</span>
                </button>
              ))}
            </div>
          </Reveal>
        ) : null}

        {status === 'loading' ? (
          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 lg:gap-6">
            {Array.from({ length: 4 }).map((_, index) => (
              <VideoCardSkeleton key={index} aspect="vertical" />
            ))}
          </div>
        ) : items.length === 0 ? (
          <Reveal className="mt-10">
            <div className="card p-10 text-center">
              <p className="label">{filter === 'all' ? 'No short videos yet' : 'Nothing in this category yet'}</p>
              <p className="body-lg mx-auto mt-4 max-w-md">
                Drop a file named <code className="font-mono text-white">title__category.mp4</code> into{' '}
                <code className="font-mono text-white">assets/videos/short/</code>, run Update Media and refresh.
              </p>
              {filter !== 'all' ? (
                <button type="button" className="chip mt-6" onClick={() => setFilter('all')}>
                  Show all
                </button>
              ) : null}
            </div>
          </Reveal>
        ) : (
          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 lg:gap-6">
            {items.map((item, index) => (
              <Reveal key={item.id} delay={(index % 4) * 70}>
                <VideoCard item={item} index={index} aspect="vertical" suspended={lightbox.isOpen} onOpen={() => lightbox.open(index)} />
              </Reveal>
            ))}
          </div>
        )}

        <Reveal delay={120} className="mt-12 flex flex-col gap-5 border-t border-white/8 pt-6 lg:flex-row lg:items-center lg:justify-between">
          <MediaNote items={items} />
          <p className="label shrink-0">
            <span className="text-neon">{source === 'manifest' ? 'Manifest' : 'Fallback'}</span>
            <span className="mx-2 text-white/30">/</span>
            assets/js/media.js
            <span className="mx-2 text-white/30">/</span>
            {short.length} {short.length === 1 ? 'video' : 'videos'}
            {updated ? (
              <>
                <span className="mx-2 text-white/30">/</span>
                {updated}
              </>
            ) : null}
          </p>
        </Reveal>
      </div>

      <VideoModal items={items} index={lightbox.index} onClose={lightbox.close} onChange={lightbox.setIndex} aspect="vertical" />
    </section>
  );
}
