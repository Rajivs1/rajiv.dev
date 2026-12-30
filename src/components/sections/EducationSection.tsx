import { motion } from 'motion/react';
import { Award, BookOpen, GraduationCap, Trophy } from 'lucide-react';
import { EDUCATION_HIGHLIGHTS } from '../../data/portfolio';
import { Reveal, SectionHead } from '../ui/Reveal';

const ICON_MAP = {
  degree: GraduationCap,
  activity: Trophy,
  learning: BookOpen,
};

export function EducationSection() {
  return (
    <section id="education" className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
      <SectionHead
        chapter="ch. 06"
        tag="forever a student"
        title={
          <>
            education &amp; <em className="italic text-[var(--accent)]">highlights</em>
          </>
        }
        lede="Polishing the craft slowly — through computer science fundamentals, full-stack builds, cloud labs, and campus teamwork."
      />

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {EDUCATION_HIGHLIGHTS.map((item, idx) => {
          const Icon = ICON_MAP[item.type] || Award;
          return (
            <Reveal key={item.id} delay={idx * 0.06}>
              <motion.div
                whileHover={{ y: -5, scale: 1.015 }}
                transition={{ type: 'spring', stiffness: 250, damping: 18 }}
                className="glass-card-ghibli group h-full p-6"
              >
                <div className="mb-3 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-[var(--glass-border)] bg-[var(--glass)] text-[var(--accent)] transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-[var(--ink)] transition-colors group-hover:text-[var(--accent)]">
                      {item.title}
                    </h3>
                    <p className="text-xs font-medium text-[var(--accent)]">
                      {item.subtitle}
                    </p>
                  </div>
                </div>
                <p className="text-xs leading-relaxed text-[var(--ink-soft)]">
                  {item.description}
                </p>
              </motion.div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
