import { ReactNode } from 'react';

export default function SectionHeader({
  eyebrow,
  title,
  accent,
  children,
}: {
  eyebrow: string;
  title: string;
  accent: string;
  children: ReactNode;
}) {
  return (
    <div className="reveal mb-12 lg:mb-16 grid gap-5 lg:grid-cols-[3fr_2fr] lg:items-end">
      <div>
        <p className="mb-4 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.25em] text-lime">
          <span className="h-px w-10 bg-lime" />
          {eyebrow}
        </p>
        <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.02] tracking-tight text-white">
          {title} <span className="text-gradient">{accent}</span>
        </h2>
      </div>
      <p className="max-w-md text-lg leading-relaxed text-white/55 lg:justify-self-end">{children}</p>
    </div>
  );
}
