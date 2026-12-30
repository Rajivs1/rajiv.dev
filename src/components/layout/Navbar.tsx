import { useState } from 'react';
import { Menu, Moon, Sun, Volume2, VolumeX, X } from 'lucide-react';

interface NavbarProps {
  night: boolean;
  onToggleTheme: () => void;
  audioEnabled: boolean;
  onToggleAudio: () => void;
}

const NAV_ITEMS = [
  { href: '#cafe', label: 'café' },
  { href: '#about', label: 'about' },
  { href: '#work', label: 'experience' },
  { href: '#projects', label: 'projects' },
  { href: '#skills', label: 'skills' },
  { href: '#cloud-lab', label: 'cloud lab' },
  { href: '#play', label: 'play' },
  { href: '#travels', label: 'travels' },
  { href: '#education', label: 'education' },
  { href: '#contact', label: 'say hi' },
];

export function Navbar({
  night,
  onToggleTheme,
  audioEnabled,
  onToggleAudio,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-4 z-40 px-3 sm:px-6">
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex w-fit max-w-full items-center gap-2.5 rounded-full border border-[var(--glass-border)] bg-[var(--glass)] px-3 py-1.5 pl-5 shadow-[var(--shadow)] backdrop-blur-xl sm:gap-4"
      >
        <a
          href="#top"
          className="font-hand text-2xl font-bold leading-none text-[var(--accent)] sm:text-[1.7rem]"
        >
          rajiv
        </a>

        <div className="hidden items-center gap-0.5 lg:flex">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap rounded-full px-2.5 py-1.5 text-xs font-semibold text-[var(--ink)] transition hover:bg-[var(--glass-border)]"
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          {/* Ambient Rain & Chime Toggle */}
          <button
            type="button"
            onClick={onToggleAudio}
            aria-label={audioEnabled ? 'Mute ambient rain' : 'Play ambient rain'}
            title={audioEnabled ? 'Ambient Rain: On' : 'Ambient Rain: Off'}
            className={`grid h-8 w-8 place-items-center rounded-full border transition ${
              audioEnabled
                ? 'border-[var(--accent)] bg-[var(--accent)]/20 text-[var(--accent)]'
                : 'border-[var(--glass-border)] text-[var(--ink-soft)] hover:text-[var(--ink)]'
            }`}
          >
            {audioEnabled ? (
              <Volume2 className="h-3.5 w-3.5" />
            ) : (
              <VolumeX className="h-3.5 w-3.5" />
            )}
          </button>

          {/* Day/Night Sky Toggle */}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={night ? 'Switch to day mode' : 'Switch to night mode'}
            className="relative h-8 w-[58px] rounded-full transition-colors duration-500"
            style={{
              background: night
                ? 'linear-gradient(90deg, #2b2a6b, #5a3a6e)'
                : 'linear-gradient(90deg, #ffe7a3, #a9d6f5)',
            }}
          >
            <span
              className={`absolute left-[3px] top-[3px] grid h-[26px] w-[26px] place-items-center rounded-full transition-transform duration-500 ${
                night
                  ? 'translate-x-[26px] bg-[#f3e6c4] text-[#3a2a64]'
                  : 'translate-x-0 bg-white text-[#e5a020]'
              }`}
              style={{ transitionTimingFunction: 'cubic-bezier(0.34, 1.56, 0.64, 1)' }}
            >
              {night ? <Moon className="h-3.5 w-3.5" /> : <Sun className="h-3.5 w-3.5" />}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle mobile menu"
            aria-expanded={mobileOpen}
            className="grid h-8 w-8 place-items-center rounded-full border border-[var(--glass-border)] text-[var(--ink)] lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="mx-auto mt-2 flex max-w-sm flex-col gap-1 rounded-3xl border border-[var(--glass-border)] bg-[var(--glass-strong)] p-3 shadow-[var(--shadow)] backdrop-blur-xl lg:hidden">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="rounded-2xl px-4 py-2 text-sm font-semibold text-[var(--ink)] transition hover:bg-[var(--glass-border)]"
            >
              {item.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
