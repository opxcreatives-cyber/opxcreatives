import type { ReactNode } from 'react';
import { Reveal } from './ui';

type Props = {
  label: string;
  title: ReactNode;
  children?: ReactNode;
  /** Renders the title at hero scale (used on the Work page). */
  large?: boolean;
};

export function PageHeader({ label, title, children, large = false }: Props) {
  return (
    <section className="relative overflow-hidden pt-36 pb-14 md:pt-48 md:pb-20">
      <div className="bg-hero-glow pointer-events-none absolute inset-0 opacity-70" aria-hidden />
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-70" aria-hidden />
      <div className="container-x relative">
        <Reveal>
          <p className="label flex items-center gap-3">
            <span className="h-1.5 w-1.5 rounded-full bg-neon glow-dot" aria-hidden />
            <span className="text-neon">OPX</span>
            <span className="h-px w-8 bg-white/20" aria-hidden />
            {label}
          </p>
        </Reveal>
        <Reveal delay={80}>
          <h1 className={`${large ? 'display-hero' : 'display-xl'} mt-7 max-w-[17ch] text-white`}>{title}</h1>
        </Reveal>
        {children ? (
          <Reveal delay={160} className="mt-7 max-w-2xl">
            {children}
          </Reveal>
        ) : null}
      </div>
    </section>
  );
}
