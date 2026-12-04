import { useCallback, useEffect, useRef, useState } from 'react';
import { findFallback, type MediaItem } from '../lib/media';
import { useFinePointer } from '../lib/hooks';
import { PlayGlyph, SampleTag } from './ui';

type Props = {
  item: MediaItem;
  index: number;
  aspect: 'vertical' | 'wide';
  onOpen: () => void;
  /** Pause hover previews while a dialog is open. */
  suspended?: boolean;
  className?: string;
};

/**
 * Portfolio video card.
 *
 * - The poster image is a separate <img>, so a missing poster degrades to the
 *   first frame of the video instead of an empty box.
 * - Videos are never loaded until they are needed (preload="none").
 * - Hover previews are muted; a video pauses when the pointer leaves, when it
 *   scrolls out of view, when the tab is hidden, or when a dialog opens.
 */
export function VideoCard({ item, index, aspect, onOpen, suspended = false, className = '' }: Props) {
  const [media, setMedia] = useState(item);
  const [posterFailed, setPosterFailed] = useState(!item.poster);
  const [broken, setBroken] = useState(false);
  const [hasPlayed, setHasPlayed] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const rootRef = useRef<HTMLElement>(null);
  const finePointer = useFinePointer();
  const firstFrame = !media.poster || posterFailed;

  useEffect(() => {
    setMedia(item);
    setPosterFailed(!item.poster);
    setBroken(false);
    setHasPlayed(false);
  }, [item]);

  const pause = useCallback(() => {
    videoRef.current?.pause();
  }, []);

  const play = useCallback(() => {
    const video = videoRef.current;
    if (!video || broken) return;
    video.muted = true;
    const promise = video.play();
    if (promise) {
      promise
        .then(() => setHasPlayed(true))
        .catch(() => {
          /* Autoplay was refused or the file is missing — the poster stays. */
        });
    }
  }, [broken]);

  // Pause when the card leaves the viewport.
  useEffect(() => {
    const el = rootRef.current;
    if (!el || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting) pause();
      },
      { rootMargin: '120px 0px 120px 0px' },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [pause]);

  // Pause when the tab is hidden or a dialog takes over.
  useEffect(() => {
    const onVisibility = () => {
      if (document.hidden) pause();
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, [pause]);

  useEffect(() => {
    if (suspended) pause();
  }, [suspended, pause]);

  const handleVideoError = () => {
    const fallback = findFallback(media);
    if (fallback) {
      setMedia(fallback);
      setPosterFailed(!fallback.poster);
    } else {
      setBroken(true);
    }
  };

  const number = String(index + 1).padStart(2, '0');
  const vertical = aspect === 'vertical';

  return (
    <article ref={rootRef} className={`group ${className}`}>
      <div className="relative">
        <button
          type="button"
          onClick={onOpen}
          disabled={broken}
          aria-label={`Play ${media.title} — ${media.categoryLabel}`}
          onMouseEnter={finePointer ? play : undefined}
          onMouseLeave={finePointer ? pause : undefined}
          onFocus={finePointer ? play : undefined}
          onBlur={finePointer ? pause : undefined}
          className="video-card block w-full cursor-pointer text-left disabled:cursor-default"
        >
          <div className={`relative w-full overflow-hidden ${vertical ? 'aspect-[9/16]' : 'aspect-video'}`}>
            {media.poster && !posterFailed ? (
              <img
                src={media.poster}
                alt=""
                loading="lazy"
                decoding="async"
                onError={() => setPosterFailed(true)}
                className={`absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-700 ease-expo group-hover:scale-105 ${
                  hasPlayed ? 'opacity-0' : 'opacity-100'
                }`}
              />
            ) : null}

            <video
              ref={videoRef}
              muted
              loop
              playsInline
              preload={firstFrame ? 'metadata' : 'none'}
              className={`absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-700 ease-expo group-hover:scale-105 ${
                firstFrame || hasPlayed ? 'opacity-100' : 'opacity-0'
              }`}
            >
              {media.sources.map((source, sourceIndex) => (
                <source
                  key={`${media.id}-${source.src}`}
                  src={firstFrame ? `${source.src}#t=0.1` : source.src}
                  type={source.type}
                  onError={sourceIndex === media.sources.length - 1 ? handleVideoError : undefined}
                />
              ))}
            </video>

            {broken ? (
              <div className="absolute inset-0 grid place-items-center bg-gradient-to-br from-ink-2 via-ink to-ink-2 p-6 text-center">
                <p className="label">Media unavailable</p>
              </div>
            ) : null}

            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-black/35" aria-hidden />

            {!broken ? (
              <span className="play-btn pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" aria-hidden>
                <PlayGlyph />
              </span>
            ) : null}
          </div>
        </button>

        {/* Labels sit outside the button so its accessible name stays clean. */}
        <div className="pointer-events-none absolute inset-x-4 top-4 flex items-center justify-between gap-2">
          <span className="font-mono text-[0.62rem] tracking-[0.2em] text-white/80">{number}</span>
          {media.sample ? <SampleTag /> : null}
        </div>

        {vertical ? (
          <span className="label pointer-events-none absolute bottom-4 left-4 text-white/85">{media.categoryLabel}</span>
        ) : null}
      </div>

      {vertical ? (
        <div className="mt-3.5 px-1">
          <h3 className="text-[0.95rem] font-medium leading-snug text-white transition-colors duration-300 group-hover:text-neon sm:text-[0.98rem]">
            {media.title}
          </h3>
        </div>
      ) : (
        <div className="mt-5 flex items-start justify-between gap-4 px-1">
          <div>
            <p className="label">
              <span className="text-neon">{number}</span>
              <span className="mx-2 text-white/30">/</span>
              {media.categoryLabel}
            </p>
            <h3 className="display-md mt-3 uppercase text-white transition-colors duration-300 group-hover:text-neon">{media.title}</h3>
          </div>
        </div>
      )}
    </article>
  );
}

export function VideoCardSkeleton({ aspect }: { aspect: 'vertical' | 'wide' }) {
  return (
    <div>
      <div className={`skeleton w-full rounded-[26px] border border-white/6 ${aspect === 'vertical' ? 'aspect-[9/16]' : 'aspect-video'}`} />
      <div className="skeleton mt-4 h-4 w-2/3 rounded-full" />
    </div>
  );
}
