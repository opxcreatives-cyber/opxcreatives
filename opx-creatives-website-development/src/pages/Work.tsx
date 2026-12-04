import { useMemo, useState } from 'react';
import { useMedia } from '../lib/media';
import { useLightbox } from '../lib/hooks';
import { PageHeader } from '../components/PageHeader';
import { VideoCard, VideoCardSkeleton } from '../components/VideoCard';
import { VideoModal } from '../components/VideoModal';
import { MediaNote } from '../components/home/Work';
import { FinalCTA } from '../components/home/FinalCTA';
import { Reveal } from '../components/ui';

const CANONICAL = [
  { value: 'brand-films', label: 'Brand Films' },
  { value: 'content', label: 'Content' },
  { value: 'motion', label: 'Motion' },
  { value: 'commercials', label: 'Commercials' },
];

export default function Work() {
  const { long, status } = useMedia();
  const [filter, setFilter] = useState('all');
  const lightbox = useLightbox();

  // The four studio categories are always available; any extra category found
  // in the media manifest is added automatically.
  const filters = useMemo(() => {
    const counts = new Map<string, { label: string; count: number }>();
    for (const item of long) {
      const current = counts.get(item.category);
      counts.set(item.category, { label: item.categoryLabel, count: (current?.count ?? 0) + 1 });
    }
    const canonical = CANONICAL.map((category) => ({
      ...category,
      count: counts.get(category.value)?.count ?? 0,
    }));
    const extras = [...counts.entries()]
      .filter(([value]) => !CANONICAL.some((category) => category.value === value))
      .map(([value, info]) => ({ value, label: info.label, count: info.count }));
    return [...canonical, ...extras];
  }, [long]);

  const items = useMemo(() => (filter === 'all' ? long : long.filter((item) => item.category === filter)), [long, filter]);
  const editorial = filter === 'all' && items.length >= 4;
  const activeFilter = filters.find((category) => category.value === filter);

  return (
    <>
      <PageHeader
        large
        label="Work"
        title={
          <>
            Selected <span className="text-neon-gradient">work.</span>
          </>
        }
      >
        <p className="body-lg">Brand films, content, motion and commercials. Filter by format, hover to preview, click any piece to watch it.</p>
      </PageHeader>

      <section className="pb-24 md:pb-32" aria-labelledby="portfolio-heading">
        <div className="container-x">
          <h2 id="portfolio-heading" className="sr-only">
            Portfolio
          </h2>
          <Reveal className="border-t border-white/8 pt-8">
            <div className="flex flex-wrap gap-2.5" role="group" aria-label="Filter work by category">
              <button type="button" className="chip" aria-pressed={filter === 'all'} onClick={() => setFilter('all')}>
                All
                <span className="opacity-60">{long.length}</span>
              </button>
              {filters.map((category) => (
                <button key={category.value} type="button" className="chip" aria-pressed={filter === category.value} onClick={() => setFilter(category.value)}>
                  {category.label}
                  <span className="opacity-60">{category.count}</span>
                </button>
              ))}
            </div>
          </Reveal>

          {status === 'loading' ? (
            <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-x-8 lg:gap-y-16">
              <div className="lg:col-span-7">
                <VideoCardSkeleton aspect="wide" />
              </div>
              <div className="lg:col-span-5 lg:mt-20">
                <VideoCardSkeleton aspect="wide" />
              </div>
            </div>
          ) : items.length === 0 ? (
            <div className="card mt-12 p-10 text-center">
              <p className="label">{activeFilter ? `No pieces in ${activeFilter.label} yet` : 'No pieces yet'}</p>
              <p className="body-lg mx-auto mt-4 max-w-lg">
                Drop a file named <code className="font-mono text-white">title__{activeFilter?.value ?? 'category'}.mp4</code> into{' '}
                <code className="font-mono text-white">assets/videos/long/</code>, run Update Media and refresh.
              </p>
              {filter !== 'all' ? (
                <button type="button" className="chip mt-6" onClick={() => setFilter('all')}>
                  Show all
                </button>
              ) : null}
            </div>
          ) : (
            <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-x-8 lg:gap-y-16">
              {items.map((item, index) => (
                <Reveal
                  key={item.id}
                  delay={(index % 2) * 120}
                  className={editorial ? (index % 2 === 0 ? 'lg:col-span-7' : 'lg:col-span-5 lg:mt-20') : 'lg:col-span-6'}
                >
                  <VideoCard item={item} index={index} aspect="wide" suspended={lightbox.isOpen} onOpen={() => lightbox.open(index)} />
                </Reveal>
              ))}
            </div>
          )}

          <Reveal delay={120} className="mt-14 border-t border-white/8 pt-6">
            <MediaNote items={items} />
          </Reveal>
        </div>
      </section>

      <VideoModal items={items} index={lightbox.index} onClose={lightbox.close} onChange={lightbox.setIndex} aspect="wide" />
      <FinalCTA />
    </>
  );
}
