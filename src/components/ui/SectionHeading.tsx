import type { ReactNode } from 'react';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  icon?: ReactNode;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  icon,
}: SectionHeadingProps) {
  return (
    <div className="mb-6 flex items-start justify-between gap-4 border-b border-white/10 pb-4">
      <div>
        <div className="mb-1.5 flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-[#22D3EE]">
          {icon}
          <span>{eyebrow}</span>
        </div>
        <h2 className="text-2xl font-semibold tracking-tight text-[#F8FAFC] sm:text-3xl">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-1.5 max-w-2xl text-sm text-[#94A3B8]">{subtitle}</p>
        )}
      </div>
    </div>
  );
}
