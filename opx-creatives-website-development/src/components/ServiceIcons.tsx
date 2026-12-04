import type { Capability } from '../data/services';

const base = 'h-9 w-9';

/** Custom service icons. Hover animations are driven by the parent `.group`. */
export function CapabilityIcon({ kind, className = '' }: { kind: Capability['icon']; className?: string }) {
  switch (kind) {
    case 'edit':
      return (
        <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={`${base} ${className}`} aria-hidden>
          <rect x="5" y="9" width="15" height="8" rx="2.5" className="text-white/35" />
          <rect x="23" y="9" width="20" height="8" rx="2.5" className="text-white/35" />
          <rect x="5" y="20" width="24" height="8" rx="2.5" className="text-white/35" />
          <rect x="32" y="20" width="11" height="8" rx="2.5" className="text-white/35" />
          <rect x="5" y="31" width="10" height="8" rx="2.5" className="text-white/35" />
          <rect x="18" y="31" width="25" height="8" rx="2.5" className="text-white/35" />
          <g className="text-neon transition-transform duration-700 ease-expo group-hover:translate-x-2.5">
            <path d="M25 5 V44" />
            <path d="M21.5 6.5 L25 10 L28.5 6.5" />
          </g>
        </svg>
      );
    case 'motion':
      return (
        <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={`${base} ${className}`} aria-hidden>
          <circle cx="15" cy="29" r="8" className="text-white/40 transition-transform duration-700 ease-expo group-hover:-translate-y-1.5" />
          <rect x="25" y="8" width="15" height="15" rx="3.5" style={{ transformOrigin: '32.5px 15.5px' }} className="text-white/40 transition-transform duration-700 ease-expo group-hover:translate-x-1 group-hover:rotate-12" />
          <path d="M5 42 C 14 36, 24 46, 43 33" strokeDasharray="1.5 5" className="text-neon/75" />
          <circle cx="39" cy="29" r="2.6" className="text-neon transition-transform duration-700 ease-expo group-hover:translate-x-1" fill="currentColor" />
        </svg>
      );
    case 'production':
      return (
        <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={`${base} ${className}`} aria-hidden>
          <path d="M7 16 V10 a3 3 0 0 1 3 -3 H16" className="text-white/40 transition-transform duration-500 ease-expo group-hover:-translate-x-1 group-hover:-translate-y-1" />
          <path d="M32 7 H35 a3 3 0 0 1 3 3 V16" className="text-white/40 transition-transform duration-500 ease-expo group-hover:translate-x-1 group-hover:-translate-y-1" />
          <path d="M41 32 V38 a3 3 0 0 1 -3 3 H32" className="text-white/40 transition-transform duration-500 ease-expo group-hover:translate-x-1 group-hover:translate-y-1" />
          <path d="M16 41 H10 a3 3 0 0 1 -3 -3 V32" className="text-white/40 transition-transform duration-500 ease-expo group-hover:-translate-x-1 group-hover:translate-y-1" />
          <circle cx="24" cy="24" r="7" className="text-neon" />
          <circle cx="24" cy="24" r="2.6" className="text-neon animate-pulse-dot" fill="currentColor" />
        </svg>
      );
    case 'social':
      return (
        <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={`${base} ${className}`} aria-hidden>
          <rect x="14" y="5" width="20" height="38" rx="5.5" className="text-white/40" />
          <path d="M21 19 L30 24.5 L21 30 Z" style={{ transformOrigin: '24px 24.5px' }} className="text-neon transition-transform duration-500 ease-expo group-hover:scale-125" fill="currentColor" />
          <path d="M20 36.5 H28" className="text-white/40" />
          <path d="M6 14 v6 M42 28 v6" className="text-neon/70" />
        </svg>
      );
  }
}
