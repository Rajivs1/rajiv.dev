import { ExternalLink, Github, Layers } from 'lucide-react';
import type { ProjectItem } from '../../types/portfolio';

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <article className="glass-card group flex flex-col justify-between rounded-xl p-5 transition-all duration-300">
      <div>
        {/* Visual preview banner */}
        <div className="relative mb-4 flex h-28 items-end overflow-hidden rounded-lg border border-white/10 bg-gradient-to-br from-[#111827] via-[#1F2937]/70 to-[#080A12] p-3.5">
          <div className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-[#8B5CF6]/20 blur-2xl transition-opacity group-hover:opacity-100" />
          <div className="pointer-events-none absolute bottom-0 left-0 h-16 w-28 rounded-full bg-[#22D3EE]/10 blur-xl" />
          <div className="relative z-10 flex w-full items-center justify-between">
            <span className="inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-[#080A12]/70 px-2.5 py-1 text-[11px] font-mono text-[#38BDF8]">
              <Layers className="h-3 w-3" />
              {project.category}
            </span>
            <span className="font-mono text-xs text-[#94A3B8]">
              0{index + 1}
            </span>
          </div>
        </div>

        <h3 className="text-lg font-semibold text-[#F8FAFC] transition-colors group-hover:text-[#38BDF8]">
          {project.name}
        </h3>
        <p className="mt-1.5 text-sm leading-relaxed text-[#94A3B8]">
          {project.description}
        </p>

        <ul className="mt-3 space-y-1.5">
          {project.features.map((feature) => (
            <li
              key={feature}
              className="flex items-start gap-2 text-xs text-[#CBD5E1]"
            >
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#22D3EE]" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-white/10 bg-[#080A12]/60 px-2 py-0.5 text-[11px] font-mono text-[#94A3B8]"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-white/10 pt-3.5">
        <span
          title={project.githubPlaceholder}
          className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#111827]/70 px-2.5 py-1.5 text-xs text-[#94A3B8]"
        >
          <Github className="h-3.5 w-3.5 text-[#8B5CF6]" />
          <span>{project.githubPlaceholder}</span>
        </span>
        <span
          title={project.liveDemoPlaceholder}
          className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#111827]/70 px-2.5 py-1.5 text-xs text-[#94A3B8]"
        >
          <ExternalLink className="h-3.5 w-3.5 text-[#38BDF8]" />
          <span>{project.liveDemoPlaceholder}</span>
        </span>
      </div>
    </article>
  );
}
