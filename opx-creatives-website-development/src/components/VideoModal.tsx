import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { findFallback, type MediaItem } from '../lib/media';
import { useScrollLock } from '../lib/hooks';

type Props = {
  items: MediaItem[];
  index: number | null;
  onClose: () => void;
  onChange: (index: number) => void;
  aspect: 'vertical' | 'wide';
};

/**
 * Lightbox player. Native HTML5 playback with the browser's own controls,
 * keyboard navigation (Esc, ←, →) and focus returned to the trigger on close.
 * Playback starts muted — sound is always a deliberate click.
 */
export function VideoModal({ items, index, onClose, onChange, aspect }: Props) {
  const open = index !== null && index >= 0 && index < items.length;
  const item = open ? items[index] : null;
  const videoRef = useRef<HTMLVideoElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const [media, setMedia] = useState<MediaItem | null>(item);
  const [muted, setMuted] = useState(true);
  const [failed, setFailed] = useState(false);
  useScrollLock(open);

  useEffect(() => {
    setMedia(item);
    setMuted(true);
    setFailed(false);
  }, [item]);

  const previous = useCallback(() => {
    if (index === null) return;
    onChange((index - 1 + items.length) % items.length);
  }, [index, items.length, onChange]);

  const next = useCallback(() => {
    if (index === null) return;
    onChange((index + 1) % items.length);
  }, [index, items.length, onChange]);

  useEffect(() => {
    if (!open) return;
    const dialog = document.querySelector<HTMLElement>('[role="dialog"]');
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      else if (event.key === 'ArrowLeft') previous();
      else if (event.key === 'ArrowRight') next();
      else if (event.key === 'Tab' && dialog) {
        // Keep keyboard focus inside the dialog.
        const focusable = [...dialog.querySelectorAll<HTMLElement>('button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])')];
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        const active = document.activeElement as HTMLElement | null;
        if (event.shiftKey && (active === first || !dialog.contains(active))) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && (active === last || !dialog.contains(active))) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose, previous, next]);

  useEffect(() => {
    if (!open) return;
    const trigger = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    return () => trigger?.focus?.();
  }, [open]);

  // Start playback (muted) whenever a new clip is shown.
  useEffect(() => {
    const video = videoRef.current;
    if (!open || !video) return;
    video.muted = true;
    const promise = video.play();
    if (promise) promise.catch(() => undefined);
  }, [open, media?.src]);

  if (!open || !item || !media) return null;

  const toggleSound = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !muted;
    setMuted(!muted);
  };

  const handleError = () => {
    const fallback = findFallback(media);
    if (fallback && fallback.src !== media.src) setMedia(fallback);
    else setFailed(true);
  };

  const vertical = aspect === 'vertical';
  const counter = `${String(index + 1).padStart(2, '0')} / ${String(items.length).padStart(2, '0')}`;

  const navButton = (direction: 'previous' | 'next') => (
    <button
      type="button"
      onClick={direction === 'previous' ? previous : next}
      aria-label={`${direction === 'previous' ? 'Previous' : 'Next'} video`}
      className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-white/16 bg-black/50 text-white transition-colors hover:border-neon hover:text-neon"
    >
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden className={direction === 'previous' ? 'rotate-180' : ''}>
        <path d="M3 8 H13" />
        <path d="M9 4 L13 8 L9 12" />
      </svg>
    </button>
  );

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 md:p-10"
      role="dialog"
      aria-modal="true"
      aria-label={`${media.title} — video player`}
    >
      <div className="absolute inset-0 bg-black/92 backdrop-blur-xl" onClick={onClose} aria-hidden />

      <button
        ref={closeRef}
        type="button"
        onClick={onClose}
        aria-label="Close player"
        className="absolute right-4 top-4 z-20 grid h-11 w-11 place-items-center rounded-full border border-white/20 bg-black/60 text-white transition-colors hover:border-neon hover:text-neon md:right-6 md:top-6"
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden>
          <path d="M3.5 3.5 L12.5 12.5 M12.5 3.5 L3.5 12.5" />
        </svg>
      </button>

      <div className="relative z-10 flex w-full max-w-6xl flex-col items-center gap-4">
        <div className="flex w-full items-end justify-between gap-4 pr-14 md:pr-16">
          <div>
            <p className="label text-neon">{media.categoryLabel}</p>
            <h2 className="display-md mt-2 uppercase text-white">{media.title}</h2>
          </div>
          <p className="label shrink-0">{counter}</p>
        </div>

        <div className="flex w-full items-center justify-center gap-4 md:gap-6">
          <div className="hidden md:block">{navButton('previous')}</div>

          <div
            className={`relative overflow-hidden rounded-[26px] border border-white/12 bg-black ${
              vertical ? 'aspect-[9/16] h-[min(72vh,820px)] max-w-full' : 'aspect-video w-full max-w-5xl'
            }`}
          >
            {failed ? (
              <div className="grid h-full w-full place-items-center p-8 text-center">
                <p className="label">This video could not be played in this browser.</p>
              </div>
            ) : (
              <video
                key={media.src}
                ref={videoRef}
                className="h-full w-full object-contain"
                controls
                playsInline
                loop
                muted={muted}
                poster={media.poster ?? undefined}
                preload="metadata"
              >
                {media.sources.map((source, sourceIndex) => (
                  <source key={source.src} src={source.src} type={source.type} onError={sourceIndex === media.sources.length - 1 ? handleError : undefined} />
                ))}
              </video>
            )}

            {!failed && muted ? (
              <button
                type="button"
                onClick={toggleSound}
                className="absolute left-3 top-3 z-10 inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/65 px-3.5 py-2 font-mono text-[0.62rem] uppercase tracking-[0.18em] text-white backdrop-blur-md transition-colors hover:border-neon hover:text-neon"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-neon" aria-hidden />
                Tap for sound
              </button>
            ) : null}
          </div>

          <div className="hidden md:block">{navButton('next')}</div>
        </div>

        <div className="flex w-full items-center justify-center gap-3 md:hidden">
          {navButton('previous')}
          {navButton('next')}
        </div>
      </div>
    </div>,
    document.body,
  );
}
