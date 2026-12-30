import type { ReactNode } from 'react';
import { motion } from 'motion/react';

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function Reveal({ children, className = '', delay = 0 }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.6,
        delay,
        type: 'spring',
        stiffness: 140,
        damping: 18,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface SectionHeadProps {
  chapter: string;
  tag: string;
  title: ReactNode;
  lede?: string;
}

export function SectionHead({ chapter, tag, title, lede }: SectionHeadProps) {
  return (
    <Reveal className="mb-10 text-center">
      <div className="mb-2 flex items-center justify-center gap-2.5 text-xs font-semibold uppercase tracking-[0.22em] text-[var(--eyebrow)]">
        <span>{chapter}</span>
        <span aria-hidden="true">·</span>
        <span className="font-hand text-lg normal-case tracking-normal text-[var(--accent)]">
          {tag}
        </span>
      </div>
      <h2 className="font-display text-4xl font-semibold leading-[1.05] tracking-tight text-[var(--ink)] sm:text-5xl md:text-6xl">
        {title}
      </h2>
      {lede && (
        <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[var(--ink-soft)] sm:text-base">
          {lede}
        </p>
      )}
    </Reveal>
  );
}
