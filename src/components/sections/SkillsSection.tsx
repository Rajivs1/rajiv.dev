import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SKILL_CATEGORIES } from '../../data/skills';
import { Reveal, SectionHead } from '../ui/Reveal';

export function SkillsSection() {
  const [selected, setSelected] = useState<string>('all');

  const visible =
    selected === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((c) => c.id === selected);

  return (
    <section id="skills" className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
      <SectionHead
        chapter="ch. 04"
        tag="the toolkit"
        title={
          <>
            skills &amp; <em className="italic text-[var(--accent)]">technologies</em>
          </>
        }
        lede="Frontend, backend, programming languages, Microsoft cloud infrastructure, and everyday developer tools."
      />

      <Reveal className="mb-8 flex flex-wrap justify-center gap-2">
        <button
          type="button"
          onClick={() => setSelected('all')}
          className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
            selected === 'all'
              ? 'bg-gradient-to-r from-[#7c3aed] to-[#ff7eb3] text-white shadow-md'
              : 'border border-[var(--glass-border)] bg-[var(--glass)] text-[var(--ink)] hover:border-[var(--accent)]'
          }`}
        >
          All
        </button>
        {SKILL_CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => setSelected(cat.id)}
            className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
              selected === cat.id
                ? 'bg-gradient-to-r from-[#7c3aed] to-[#ff7eb3] text-white shadow-md'
                : 'border border-[var(--glass-border)] bg-[var(--glass)] text-[var(--ink)] hover:border-[var(--accent)]'
            }`}
          >
            {cat.title}
          </button>
        ))}
      </Reveal>

      <AnimatePresence mode="wait">
        <motion.div
          key={selected}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.22 }}
          className="grid gap-5 md:grid-cols-2"
        >
          {visible.map((cat) => (
            <div key={cat.id} className="glass-card-ghibli p-6">
              <div className="mb-2 flex items-center justify-between">
                <h3 className="font-display text-2xl font-semibold text-[var(--ink)]">
                  {cat.title}
                </h3>
                <span className="font-mono text-xs text-[var(--accent)]">
                  {cat.items.length} items
                </span>
              </div>
              <p className="mb-4 text-xs text-[var(--ink-soft)]">
                {cat.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {cat.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-[var(--glass-border)] bg-[var(--glass)] px-3 py-1 text-xs font-semibold text-[var(--ink)] transition hover:border-[var(--accent)]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
