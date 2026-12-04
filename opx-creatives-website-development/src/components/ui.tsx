import { useRef, type CSSProperties, type MouseEvent, type ReactNode } from 'react';
import { useRevealRef } from '../lib/hooks';

/* ------------------------------------------------------------------ */
/*  Scroll reveal                                                      */
/* ------------------------------------------------------------------ */
type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Delay in milliseconds, used to stagger siblings. */
  delay?: number;
  as?: 'div' | 'section' | 'article' | 'li' | 'header' | 'figure' | 'p';
};

export function Reveal({ children, className = '', delay = 0, as: Tag = 'div' }: RevealProps) {
  const ref = useRevealRef<HTMLElement>();
  return (
    <Tag ref={ref as never} className={`reveal ${className}`} style={{ '--reveal-delay': `${delay}ms` } as CSSProperties}>
      {children}
    </Tag>
  );
}

/* ------------------------------------------------------------------ */
/*  Editorial section label                                            */
/* ------------------------------------------------------------------ */
export function SectionLabel({ index, children, className = '' }: { index: string; children: ReactNode; className?: string }) {
  return (
    <div className={`label flex items-center gap-3 ${className}`}>
      <span className="h-1.5 w-1.5 rounded-full bg-neon glow-dot" aria-hidden />
      <span className="text-neon">{index}</span>
      <span className="h-px w-8 bg-white/20" aria-hidden />
      <span>{children}</span>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Icons                                                              */
/* ------------------------------------------------------------------ */
export function ArrowUpRight({ className = '' }: { className?: string }) {
  return (
    <svg className={`arrow ${className}`} width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M3 11 L11 3" />
      <path d="M4.5 3 H11 V9.5" />
    </svg>
  );
}

export function ArrowDown({ className = '' }: { className?: string }) {
  return (
    <svg className={`arrow-down ${className}`} width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M7 2.5 V11.5" />
      <path d="M3 7.5 L7 11.5 L11 7.5" />
    </svg>
  );
}

export function ArrowRight({ className = '' }: { className?: string }) {
  return (
    <svg className={className} width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M2.5 7 H11.5" />
      <path d="M7.5 3 L11.5 7 L7.5 11" />
    </svg>
  );
}

export function PlayGlyph({ className = '' }: { className?: string }) {
  return (
    <svg className={className} width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden>
      <path d="M5 3.2 L12.5 8 L5 12.8 Z" />
    </svg>
  );
}

/** The OPX mark: a record light inside a cut ring. */
export function LogoMark({ className = '' }: { className?: string }) {
  return (
    <svg className={className} width="30" height="30" viewBox="0 0 64 64" aria-hidden>
      <circle cx="32" cy="32" r="23" fill="none" stroke="currentColor" strokeWidth="7" />
      <path d="M26 20.5 L44 32 L26 43.5 Z" fill="currentColor" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  Motion primitives                                                  */
/* ------------------------------------------------------------------ */
export function Magnetic({ children, strength = 0.26, className = '' }: { children: ReactNode; strength?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const onMove = (event: MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = el.getBoundingClientRect();
    const x = (event.clientX - (rect.left + rect.width / 2)) * strength;
    const y = (event.clientY - (rect.top + rect.height / 2)) * strength;
    el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  };
  const onLeave = () => {
    if (ref.current) ref.current.style.transform = 'translate3d(0, 0, 0)';
  };
  return (
    <div ref={ref} onMouseMove={onMove} onMouseLeave={onLeave} className={`magnetic ${className}`}>
      {children}
    </div>
  );
}

/** Card with a neon spotlight that follows the pointer. */
export function SpotlightCard({ children, className = '', ...rest }: { children: ReactNode; className?: string } & React.HTMLAttributes<HTMLDivElement>) {
  const ref = useRef<HTMLDivElement>(null);
  const onMove = (event: MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${event.clientX - rect.left}px`);
    el.style.setProperty('--my', `${event.clientY - rect.top}px`);
  };
  return (
    <div ref={ref} onMouseMove={onMove} className={`card ${className}`} {...rest}>
      {children}
    </div>
  );
}

export function Marquee({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`marquee ${className}`} aria-hidden>
      <div className="marquee-track">{children}</div>
      <div className="marquee-track">{children}</div>
    </div>
  );
}

export function SampleTag({ className = '' }: { className?: string }) {
  return <span className={`tag bg-black/55 backdrop-blur-md ${className}`}>Sample</span>;
}
