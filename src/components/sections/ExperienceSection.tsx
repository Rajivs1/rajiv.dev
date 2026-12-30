import { Building2, CheckCircle2, MapPin } from 'lucide-react';
import { EXPERIENCE_DATA } from '../../data/experience';
import { Reveal, SectionHead } from '../ui/Reveal';

export function ExperienceSection() {
  return (
    <section id="work" className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
      <SectionHead
        chapter="ch. 02"
        tag="what i do by day"
        title={
          <>
            enterprise <em className="italic text-[var(--accent)]">cloud</em> &amp; infra
          </>
        }
        lede="Hands-on experience supporting Microsoft 365 administration, hybrid identity synchronization, and enterprise IT infrastructure."
      />

      <div className="space-y-6">
        {EXPERIENCE_DATA.map((item) => (
          <Reveal key={item.id} className="glass-card-ghibli relative p-6 sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[var(--glass-border)] pb-5">
              <div>
                <span className="inline-block rounded-full bg-[var(--accent)]/15 px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[var(--accent)]">
                  Experience
                </span>
                <h3 className="font-display mt-2 text-2xl font-semibold text-[var(--ink)] sm:text-3xl">
                  {item.position}{' '}
                  <span className="italic text-[var(--accent)]">@ {item.company}</span>
                </h3>
                <div className="mt-2 flex flex-wrap items-center gap-4 text-xs font-medium text-[var(--ink-soft)]">
                  <span className="inline-flex items-center gap-1.5">
                    <Building2 className="h-3.5 w-3.5 text-[var(--accent)]" />
                    {item.company}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-[var(--accent-2)]" />
                    {item.location}
                  </span>
                </div>
              </div>

              <div className="rounded-2xl border border-[var(--glass-border)] bg-[var(--glass)] px-4 py-2 text-xs">
                <span className="text-[var(--ink-soft)]">Client Project: </span>
                <span className="font-semibold text-[var(--ink)]">
                  {item.clientProject}
                </span>
              </div>
            </div>

            <div className="mt-5 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
              {item.responsibilities.map((resp) => (
                <div
                  key={resp}
                  className="flex items-start gap-2 rounded-2xl border border-[var(--glass-border)] bg-[var(--glass)] p-3 text-xs font-medium text-[var(--ink)]"
                >
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent)]" />
                  <span>{resp}</span>
                </div>
              ))}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
