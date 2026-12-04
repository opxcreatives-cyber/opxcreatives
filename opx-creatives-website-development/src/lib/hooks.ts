import { useEffect, useRef, useState, type RefObject } from 'react';

export function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    const onChange = (event: MediaQueryListEvent) => setReduced(event.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);
  return reduced;
}

/** True once the element has entered the viewport (and stays true). */
export function useInView<T extends HTMLElement>(ref: RefObject<T | null>, rootMargin = '0px 0px -8% 0px'): boolean {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || inView) return;
    if (!('IntersectionObserver' in window)) {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold: 0.05, rootMargin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref, inView, rootMargin]);
  return inView;
}

/** Counts from 0 to `target` when `active` becomes true. */
export function useCountUp(target: number, active: boolean, duration = 1400): number {
  const [value, setValue] = useState(0);
  const reduced = usePrefersReducedMotion();
  useEffect(() => {
    if (!active) return;
    if (reduced) {
      setValue(target);
      return;
    }
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 4);
      setValue(Math.round(target * eased));
      if (progress < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, active, duration, reduced]);
  return value;
}

/** Locks page scrolling while `locked` is true (menus, dialogs). */
export function useScrollLock(locked: boolean) {
  useEffect(() => {
    if (!locked) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, [locked]);
}

/** A ticking timecode (HH:MM:SS:FF at 24 fps) for the hero corner detail. */
export function useTimecode(): string {
  const [code, setCode] = useState('00:00:00:00');
  const reduced = usePrefersReducedMotion();
  useEffect(() => {
    if (reduced) return;
    const started = performance.now();
    const id = window.setInterval(() => {
      const frames = Math.floor((performance.now() - started) / 1000 * 24);
      const ff = frames % 24;
      const total = Math.floor(frames / 24);
      const ss = total % 60;
      const mm = Math.floor(total / 60) % 60;
      const hh = Math.floor(total / 3600);
      const pad = (n: number) => String(n).padStart(2, '0');
      setCode(`${pad(hh)}:${pad(mm)}:${pad(ss)}:${pad(ff)}`);
    }, 1000 / 12);
    return () => window.clearInterval(id);
  }, [reduced]);
  return code;
}

/** Tracks whether the pointer is a fine mouse pointer (not touch). */
export function useFinePointer(): boolean {
  const [fine, setFine] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    setFine(mq.matches);
    const onChange = (event: MediaQueryListEvent) => setFine(event.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);
  return fine;
}

/** Adds the `is-in` class when the element scrolls into view. */
export function useRevealRef<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const show = () => el.classList.add('is-in');
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
      show();
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          show();
          io.disconnect();
        }
      },
      { threshold: 0.05, rootMargin: '0px 0px -7% 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return ref;
}

/** State for the video lightbox: which item is open, plus open/close helpers. */
export function useLightbox() {
  const [index, setIndex] = useState<number | null>(null);
  return {
    index,
    setIndex,
    open: (value: number) => setIndex(value),
    close: () => setIndex(null),
    isOpen: index !== null,
  };
}
