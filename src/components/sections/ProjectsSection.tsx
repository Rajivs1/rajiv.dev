import { motion } from 'motion/react';
import { ExternalLink, Github } from 'lucide-react';
import { PROJECTS_DATA } from '../../data/projects';
import { Reveal, SectionHead } from '../ui/Reveal';

export function ProjectsSection() {
  return (
    <section id="projects" className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
      <SectionHead
        chapter="ch. 03"
        tag="little castles i've built"
        title={
          <>
            featured <em className="italic text-[var(--accent)]">projects</em>
          </>
        }
        lede="Full-stack web applications spanning EdTech, AI interview prep, travel planning, fitness, logistics, and enterprise tools."
      />

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {PROJECTS_DATA.map((project, idx) => (
          <Reveal key={project.id} delay={idx * 0.06}>
            <motion.article
              whileHover={{ y: -8, scale: 1.02 }}
              whileTap={{ scale: 0.99 }}
              transition={{ type: 'spring', stiffness: 260, damping: 18 }}
              className="glass-card-ghibli group relative flex h-full flex-col justify-between bg-gradient-to-br from-white/70 via-[#f4edff]/60 to-[#ffe9f3]/55 p-6 dark:from-[#211c48]/75 dark:via-[#2c2158]/65 dark:to-[#1a163a]/75"
            >
              {/* Expanding top accent bar */}
              <div className="absolute left-0 top-0 h-[3px] w-14 rounded-full bg-gradient-to-r from-[#8a5cf6] via-[#ff7eb3] to-[#38bdf8] transition-all duration-500 group-hover:w-full" />

              <div>
                <div className="mb-3 flex items-center justify-between">
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[var(--accent)]/15 font-mono text-xs font-bold text-[var(--accent)] transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
                    0{idx + 1}
                  </span>
                  <span className="rounded-full border border-[var(--glass-border)] bg-white/50 px-2.5 py-0.5 text-[11px] font-semibold text-[var(--ink-soft)] transition-colors group-hover:border-[var(--accent)]/40 group-hover:text-[var(--ink)] dark:bg-[#141132]/60">
                    {project.category}
                  </span>
                </div>

                <h3 className="font-display text-2xl font-semibold text-[var(--ink)] transition-colors group-hover:text-[var(--accent)]">
                  {project.name}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[var(--ink-soft)] sm:text-sm">
                  {project.description}
                </p>

                <ul className="mt-3 space-y-1 text-xs text-[var(--ink)]">
                  {project.features.map((f) => (
                    <li key={f} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-2)] transition-transform duration-300 group-hover:scale-125" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 border-t border-[var(--glass-border)] pt-4">
                <div className="mb-3 flex flex-wrap gap-1.5">
                  {project.techStack.map((tech) => (
                    <motion.span
                      key={tech}
                      whileHover={{ y: -2, scale: 1.06 }}
                      className="rounded-full border border-[var(--glass-border)] bg-white/50 px-2.5 py-0.5 text-[11px] font-medium text-[var(--ink)] transition-colors hover:border-[var(--accent)] dark:bg-[#141132]/60"
                    >
                      {tech}
                    </motion.span>
                  ))}
                </div>
                <div className="flex flex-wrap gap-2 text-[11px] text-[var(--ink-soft)]">
                  <span className="inline-flex items-center gap-1">
                    <Github className="h-3.5 w-3.5 text-[var(--accent)]" />
                    {project.githubPlaceholder}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <ExternalLink className="h-3.5 w-3.5 text-[var(--cyan)]" />
                    {project.liveDemoPlaceholder}
                  </span>
                </div>
              </div>
            </motion.article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
