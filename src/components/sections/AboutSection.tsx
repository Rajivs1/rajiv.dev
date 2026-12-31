import { Download, Github, GraduationCap, Linkedin, MapPin, User } from 'lucide-react';
import { PROFILE_DATA } from '../../data/portfolio';
import { Reveal, SectionHead } from '../ui/Reveal';

export function AboutSection() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
      <SectionHead
        chapter="ch. 01"
        tag="who i am"
        title={
          <>
            a little <em className="italic text-[var(--accent)]">bit</em> of code &amp; cloud
          </>
        }
      />

      <div className="grid items-center gap-7 md:grid-cols-[290px_1fr]">
        {/* Polaroid-style Portrait Card */}
        <Reveal className="glass-card-ghibli flex flex-col items-center p-5 text-center">
          <div className="relative flex h-56 w-full flex-col items-center justify-center overflow-hidden rounded-2xl border border-[var(--glass-border)] bg-gradient-to-br from-[#8a5cf6]/20 via-[#38bdf8]/15 to-[#ff7eb3]/20">
            <div className="flex h-24 w-24 items-center justify-center rounded-full border border-[var(--glass-border)] bg-[var(--glass-strong)] shadow-lg">
              <User className="h-11 w-11 text-[var(--accent)]" />
            </div>
            <span className="mt-3 rounded-full border border-[var(--glass-border)] bg-[var(--glass)] px-3 py-0.5 font-mono text-xs text-[var(--ink)]">
              @{PROFILE_DATA.githubUsername}
            </span>
          </div>
          <p className="font-hand mt-3 text-xl text-[var(--accent)]">
            full stack &amp; cloud explorer
          </p>
        </Reveal>

        {/* Bio & Links */}
        <Reveal className="glass-card-ghibli p-6 sm:p-8" delay={0.08}>
          <div className="mb-4 flex flex-wrap items-center gap-3 text-xs font-semibold text-[var(--eyebrow)]">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--glass-border)] bg-[var(--glass)] px-3 py-1">
              <GraduationCap className="h-3.5 w-3.5" />
              {PROFILE_DATA.education}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--glass-border)] bg-[var(--glass)] px-3 py-1">
              <MapPin className="h-3.5 w-3.5" />
              {PROFILE_DATA.college}
            </span>
          </div>

          <p className="text-base leading-relaxed text-[var(--ink)] sm:text-lg">
            {PROFILE_DATA.introduction}
          </p>

          <p className="font-hand mt-4 text-2xl text-[var(--accent)]">
            &ldquo;building clean web apps by day, exploring Azure &amp; hybrid infrastructure labs by night.&rdquo;
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href={PROFILE_DATA.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--glass-border)] bg-[var(--glass)] px-4 py-2 text-xs font-semibold text-[var(--ink)] transition hover:border-[var(--accent)]"
            >
              <Github className="h-4 w-4 text-[var(--accent)]" />
              <span>GitHub (@{PROFILE_DATA.githubUsername})</span>
            </a>
            <a
              href={PROFILE_DATA.linkedinPlaceholder}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--glass-border)] bg-[var(--glass)] px-4 py-2 text-xs font-semibold text-[var(--ink)] transition hover:border-[var(--accent)]"
            >
              <Linkedin className="h-4 w-4 text-[var(--cyan)]" />
              <span>LinkedIn</span>
            </a>
            <a
              href={PROFILE_DATA.resumePath}
              download="Rajiv_Ranjan_Resume.pdf"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--ink)] px-4 py-2 text-xs font-semibold text-white dark:bg-[var(--accent)] dark:text-[#141438]"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Download Resume</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
