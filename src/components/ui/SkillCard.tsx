import type { SkillCategory } from '../../types/portfolio';

interface SkillCardProps {
  category: SkillCategory;
}

const ACCENT_MAP = {
  purple: 'border-[#8B5CF6]/30 text-[#A78BFA] bg-[#8B5CF6]/10',
  blue: 'border-[#38BDF8]/30 text-[#38BDF8] bg-[#38BDF8]/10',
  cyan: 'border-[#22D3EE]/30 text-[#22D3EE] bg-[#22D3EE]/10',
};

export function SkillCard({ category }: SkillCardProps) {
  return (
    <div className="glass-card rounded-xl p-5">
      <div className="mb-3 flex items-center justify-between gap-2">
        <h3 className="text-base font-semibold text-[#F8FAFC]">
          {category.title}
        </h3>
        <span
          className={`rounded-full border px-2.5 py-0.5 text-[11px] font-mono ${ACCENT_MAP[category.accent]}`}
        >
          {category.items.length} skills
        </span>
      </div>
      <p className="mb-4 text-xs leading-relaxed text-[#94A3B8]">
        {category.description}
      </p>
      <div className="flex flex-wrap gap-2">
        {category.items.map((skill) => (
          <span
            key={skill}
            className="rounded-lg border border-white/10 bg-[#080A12]/70 px-2.5 py-1 text-xs font-medium text-[#E2E8F0] transition hover:border-[#38BDF8]/40 hover:text-[#38BDF8]"
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
}
