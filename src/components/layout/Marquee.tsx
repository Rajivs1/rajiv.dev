const ITEMS = [
  'React.js',
  'TypeScript',
  'Node.js',
  'Three.js',
  'Microsoft Azure',
  'Microsoft Entra ID',
  'Active Directory',
  'Azure AD Connect',
  'Hyper-V',
  'Storage Spaces Direct',
  'MongoDB',
  'Tailwind CSS',
];

export function Marquee() {
  const repeated = [...ITEMS, ...ITEMS];
  return (
    <div className="my-4 overflow-hidden border-y border-[var(--glass-border)] bg-[var(--glass)] py-3 backdrop-blur-md">
      <div className="marquee-track flex items-center gap-8">
        {repeated.map((item, idx) => (
          <span
            key={`${item}-${idx}`}
            className="flex items-center gap-8 whitespace-nowrap text-xs font-semibold uppercase tracking-[0.22em] text-[var(--ink-soft)]"
          >
            <span>{item}</span>
            <span className="font-hand text-lg text-[var(--accent-2)]">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
