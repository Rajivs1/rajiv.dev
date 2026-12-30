import { motion } from 'motion/react';
import { Sparkles } from 'lucide-react';
import { Chai, Latte, Matcha } from '../art/Cups';

function Letters({
  text,
  className = '',
  delay = 0,
}: {
  text: string;
  className?: string;
  delay?: number;
}) {
  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      {[...text].map((ch, i) => (
        <motion.span
          key={i}
          className="hero-letter"
          aria-hidden="true"
          initial={{ opacity: 0, y: 54, rotate: -10 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{
            delay: delay + i * 0.045,
            type: 'spring',
            stiffness: 165,
            damping: 14,
          }}
        >
          {ch}
        </motion.span>
      ))}
    </span>
  );
}

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-screen flex-col items-center justify-center px-6 pb-20 pt-28 text-center"
    >
      <motion.p
        className="font-hand text-3xl text-[var(--accent)] sm:text-4xl"
        initial={{ opacity: 0, rotate: -12 }}
        animate={{ opacity: 1, rotate: -5 }}
        transition={{ delay: 0.15 }}
      >
        hi, i&apos;m
      </motion.p>

      <h1 className="font-display my-2 flex flex-col items-center text-[clamp(3.8rem,13vw,9.5rem)] font-semibold leading-[0.86] tracking-tight">
        <Letters text="Rajiv" delay={0.25} />
        <Letters text="Ranjan" className="italic font-medium" delay={0.5} />
      </h1>

      <motion.p
        className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--eyebrow)] sm:text-sm"
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.45 }}
      >
        <span>full stack developer</span>
        <Sparkles className="h-3.5 w-3.5 text-[var(--accent-2)]" />
        <span>cloud &amp; infrastructure enthusiast</span>
        <Sparkles className="h-3.5 w-3.5 text-[var(--cyan)]" />
        <span>b.tech cse</span>
      </motion.p>

      <motion.p
        className="mt-4 max-w-xl text-sm leading-relaxed text-[var(--ink-soft)] sm:text-base"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.55 }}
      >
        I build scalable web applications with modern JavaScript &amp; React,
        and explore Microsoft Azure, Entra ID, Active Directory, and enterprise
        cloud infrastructure.
      </motion.p>

      <motion.div
        className="mt-8 flex flex-wrap items-center justify-center gap-3"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
      >
        <a
          href="#projects"
          className="rounded-full bg-gradient-to-r from-[#7c3aed] to-[#ff7eb3] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#8a5cf6]/25 transition hover:-translate-y-0.5 hover:brightness-110"
        >
          peek inside
        </a>
        <a
          href="#cloud-lab"
          className="rounded-full border border-[var(--glass-border)] bg-[var(--glass)] px-6 py-3 text-sm font-semibold text-[var(--ink)] shadow-[var(--shadow)] backdrop-blur-md transition hover:-translate-y-0.5 hover:border-[var(--accent)]"
        >
          explore cloud lab
        </a>
        <a
          href="#contact"
          className="rounded-full border border-[var(--accent-2)]/40 bg-[var(--glass)] px-6 py-3 text-sm font-semibold text-[var(--ink)] backdrop-blur-md transition hover:-translate-y-0.5 hover:border-[var(--accent-2)]"
        >
          say hi
        </a>
      </motion.div>

      <div className="mt-8 flex items-center justify-center gap-4">
        <Matcha size={92} />
        <Latte size={92} />
        <Chai size={92} />
      </div>

      <a
        href="#about"
        className="font-hand mt-8 text-2xl text-[var(--accent)] transition hover:opacity-80"
      >
        scroll down, the sky is shifting ↓
      </a>
    </section>
  );
}
