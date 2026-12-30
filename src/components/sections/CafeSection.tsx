import { useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Download, RotateCcw } from 'lucide-react';
import {
  DRINK,
  DrinkArt,
  PolaroidSVG,
  RAMEN,
  RamenArt,
  downloadPolaroid,
  drinkName,
  ramenName,
  type DrinkConfig,
  type RamenConfig,
} from '../art/ComfortArt';
import { Reveal, SectionHead } from '../ui/Reveal';

function Chips({
  label,
  options,
  value,
  onChange,
  multi = false,
  max,
}: {
  label: string;
  options: readonly string[];
  value: string | string[];
  onChange: (v: string | string[]) => void;
  multi?: boolean;
  max?: number;
}) {
  const isOn = (o: string) =>
    multi ? (value as string[]).includes(o) : value === o;

  const toggle = (o: string) => {
    if (!multi) {
      onChange(o);
      return;
    }
    const arr = value as string[];
    if (arr.includes(o)) {
      onChange(arr.filter((v) => v !== o));
      return;
    }
    if (max && arr.length >= max) {
      onChange([...arr.slice(1), o]);
      return;
    }
    onChange([...arr, o]);
  };

  return (
    <div className="mt-3" role="group" aria-label={label}>
      <span className="mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-[var(--ink-soft)]">
        {label}
        {multi && max ? ` (up to ${max})` : ''}
      </span>
      <div className="flex flex-wrap gap-1.5">
        {options.map((o) => {
          const active = isOn(o);
          return (
            <button
              key={o}
              type="button"
              aria-pressed={active}
              onClick={() => toggle(o)}
              className={`rounded-full border px-3 py-1 text-xs font-semibold transition ${
                active
                  ? 'border-transparent bg-gradient-to-r from-[#7c3aed] to-[#ff7eb3] text-white shadow-sm'
                  : 'border-[var(--glass-border)] bg-[var(--glass)] text-[var(--ink)] hover:border-[var(--accent)]'
              }`}
            >
              {o}
            </button>
          );
        })}
      </div>
    </div>
  );
}

const todayLabel = () =>
  new Date()
    .toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    })
    .toLowerCase();

export function CafeSection() {
  const [drink, setDrink] = useState<DrinkConfig>({
    base: 'matcha',
    milk: 'oat',
    temp: 'iced',
    toppings: ['boba'],
  });
  const [ramen, setRamen] = useState<RamenConfig>({
    broth: 'miso',
    noodles: 'curly',
    toppings: ['ajitama egg', 'narutomaki', 'nori'],
  });
  const [name, setName] = useState('');
  const [printed, setPrinted] = useState(false);
  const polaroidRef = useRef<HTMLDivElement>(null);

  return (
    <section id="cafe" className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
      <SectionHead
        chapter="café corner"
        tag="every cozy workspace has a drink"
        title={
          <>
            before u get to know me, grab a{' '}
            <em className="italic text-[var(--accent)]">drink</em> &amp; a bowl of{' '}
            <em className="italic text-[var(--accent)]">comfort</em>
          </>
        }
        lede="Matcha, coffee, or chai — build your custom order and print a polaroid to take home while you explore."
      />

      {!printed ? (
        <>
          <div className="grid gap-6 md:grid-cols-2">
            {/* Drink Builder */}
            <Reveal className="glass-card-ghibli p-6">
              <div className="mx-auto mb-3 h-44 w-44">
                <svg viewBox="0 0 200 240" className="h-full w-full" aria-hidden="true">
                  <DrinkArt id="dp" {...drink} />
                </svg>
              </div>
              <h3 className="font-display text-center text-2xl font-semibold text-[var(--ink)]">
                your drink
              </h3>
              <p className="font-hand mb-3 text-center text-xl text-[var(--accent)]">
                {drinkName(drink)}
              </p>

              <Chips
                label="base"
                options={DRINK.base.map(([n]) => n)}
                value={drink.base}
                onChange={(v) => setDrink((d) => ({ ...d, base: v as string }))}
              />
              <Chips
                label="milk"
                options={DRINK.milk.map(([n]) => n)}
                value={drink.milk}
                onChange={(v) => setDrink((d) => ({ ...d, milk: v as string }))}
              />
              <Chips
                label="hot or iced"
                options={[...DRINK.temp]}
                value={drink.temp}
                onChange={(v) =>
                  setDrink((d) => ({ ...d, temp: v as 'hot' | 'iced' }))
                }
              />
              <Chips
                label="extras"
                options={[...DRINK.toppings]}
                value={drink.toppings}
                onChange={(v) =>
                  setDrink((d) => ({ ...d, toppings: v as string[] }))
                }
                multi
                max={3}
              />
            </Reveal>

            {/* Ramen Builder */}
            <Reveal className="glass-card-ghibli p-6" delay={0.08}>
              <div className="mx-auto mb-3 h-44 w-52">
                <svg viewBox="0 0 260 220" className="h-full w-full" aria-hidden="true">
                  <RamenArt id="rp" {...ramen} />
                </svg>
              </div>
              <h3 className="font-display text-center text-2xl font-semibold text-[var(--ink)]">
                your ramen
              </h3>
              <p className="font-hand mb-3 text-center text-xl text-[var(--accent)]">
                {ramenName(ramen)}
              </p>

              <Chips
                label="broth"
                options={RAMEN.broth.map(([n]) => n)}
                value={ramen.broth}
                onChange={(v) => setRamen((r) => ({ ...r, broth: v as string }))}
              />
              <Chips
                label="noodles"
                options={[...RAMEN.noodles]}
                value={ramen.noodles}
                onChange={(v) =>
                  setRamen((r) => ({ ...r, noodles: v as string }))
                }
              />
              <Chips
                label="toppings"
                options={[...RAMEN.toppings]}
                value={ramen.toppings}
                onChange={(v) =>
                  setRamen((r) => ({ ...r, toppings: v as string[] }))
                }
                multi
                max={5}
              />
            </Reveal>
          </div>

          {/* Print Bar */}
          <Reveal className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <label className="flex items-center gap-3 rounded-full border border-[var(--glass-border)] bg-[var(--glass)] px-5 py-2 backdrop-blur-md">
              <span className="font-hand text-xl text-[var(--accent)]">
                whose order is this?
              </span>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="your name"
                maxLength={20}
                className="w-36 bg-transparent text-sm font-semibold text-[var(--ink)] placeholder-[var(--ink-soft)] focus:outline-none"
              />
            </label>
            <button
              type="button"
              onClick={() => setPrinted(true)}
              className="rounded-full bg-gradient-to-r from-[#f59e0b] to-[#ff7eb3] px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:-translate-y-0.5 hover:brightness-110"
            >
              print my comfort polaroid
            </button>
          </Reveal>
        </>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 36, rotate: -5 }}
          animate={{ opacity: 1, y: 0, rotate: -1.5 }}
          transition={{ type: 'spring', stiffness: 120, damping: 14 }}
          className="flex flex-col items-center text-center"
        >
          <div ref={polaroidRef}>
            <PolaroidSVG
              caption={`${name.trim() || 'your'}${name.trim() ? "'s" : ''} comfort order`}
              sub={`${drink.temp} ${drink.base} + ${ramen.broth} ramen · ${todayLabel()}`}
            >
              <svg x="26" y="70" width="150" height="180" viewBox="0 0 200 240">
                <DrinkArt id="dpp" {...drink} />
              </svg>
              <svg x="140" y="140" width="200" height="170" viewBox="0 0 260 220">
                <RamenArt id="rpp" {...ramen} />
              </svg>
            </PolaroidSVG>
          </div>

          <p className="font-hand mt-5 text-2xl text-[var(--accent)]">
            now that you&apos;re fed and cosy, scroll on and get to know me ↓
          </p>

          <div className="mt-4 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() =>
                downloadPolaroid(
                  polaroidRef.current?.querySelector('svg'),
                  'rajiv-cafe-polaroid.png'
                )
              }
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#7c3aed] to-[#ff7eb3] px-6 py-2.5 text-xs font-semibold text-white shadow-md transition hover:brightness-110"
            >
              <Download className="h-3.5 w-3.5" />
              <span>save my polaroid</span>
            </button>
            <button
              type="button"
              onClick={() => setPrinted(false)}
              className="inline-flex items-center gap-2 rounded-full border border-[var(--glass-border)] bg-[var(--glass)] px-6 py-2.5 text-xs font-semibold text-[var(--ink)] transition hover:border-[var(--accent)]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>make another</span>
            </button>
          </div>
        </motion.div>
      )}
    </section>
  );
}
