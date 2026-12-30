import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Music } from 'lucide-react';
import { SootSprite, Totoro } from '../art/TotoroArt';
import { Reveal, SectionHead } from '../ui/Reveal';

const REASONS = [
  'just chat about cloud & tech',
  'nerd out about Azure & Entra ID',
  'get something coded or built',
  'collaborate on a full-stack app',
  'hire me for a dev or infra role',
  'swap travel & mountain recs',
];

const MELODY = [392.0, 440.0, 493.88, 587.33, 659.25, 587.33, 493.88, 440.0];

export function BusStopSection() {
  const [singing, setSinging] = useState(false);

  const playTune = () => {
    setSinging((prev) => !prev);
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      const ctx = new AudioCtx();
      MELODY.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        const start = ctx.currentTime + i * 0.24;
        osc.frequency.setValueAtTime(freq, start);
        gain.gain.setValueAtTime(0.05, start);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.36);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(start);
        osc.stop(start + 0.38);
      });
    } catch {
      // Ignore audio errors if blocked
    }
  };

  return (
    <section className="mx-auto max-w-5xl px-5 py-20 text-center sm:px-8">
      <SectionHead
        chapter="ch. 07"
        tag="my neighbour totoro"
        title={
          <>
            waiting at the bus stop
            <br />
            for your <em className="italic text-[var(--accent)]">message</em>
          </>
        }
        lede="Hit me up if you want to:"
      />

      {/* Tilted Reason Pills */}
      <Reveal className="mx-auto flex max-w-3xl flex-wrap justify-center gap-3">
        {REASONS.map((r, i) => (
          <a
            key={r}
            href="#contact"
            style={{ transform: `rotate(${i % 2 ? 2 : -2}deg)` }}
            className="rounded-full border border-[var(--glass-border)] bg-[var(--glass)] px-4 py-2 text-xs font-semibold text-[var(--ink)] backdrop-blur-md transition hover:rotate-0 hover:scale-105 hover:border-[var(--accent)]"
          >
            {r}
          </a>
        ))}
      </Reveal>

      <p className="font-hand mt-6 text-2xl text-[var(--accent)]">
        totoro and i will be at the bus stop. bring an umbrella.
      </p>

      {/* Rainy Bus Stop Scene */}
      <Reveal className="relative mx-auto mt-6 flex max-w-md flex-col items-center">
        <div className="relative flex h-[270px] w-full items-end justify-center overflow-hidden">
          {/* Rain streaks */}
          <div className="pointer-events-none absolute inset-0" aria-hidden="true">
            {Array.from({ length: 20 }, (_, i) => (
              <motion.span
                key={i}
                animate={{ y: [-20, 260], opacity: [0, 0.55, 0] }}
                transition={{
                  duration: 1.1 + (i % 4) * 0.25,
                  repeat: Infinity,
                  delay: (i % 7) * 0.18,
                  ease: 'linear',
                }}
                style={{ left: `${6 + ((i * 4.7) % 88)}%` }}
                className="absolute top-0 h-5 w-[1.5px] rounded-full bg-[var(--accent)]/60"
              />
            ))}
          </div>

          {/* Bus Stop Sign */}
          <div className="mr-5 flex flex-col items-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-full border-4 border-[#e2445c] bg-[#fffdf8] p-1 text-center font-hand text-sm font-bold leading-tight text-[#2a2440] shadow-md">
              hello stop
            </div>
            <div className="h-24 w-2 rounded-b bg-[#7c5334]" />
          </div>

          {/* Soot Sprites */}
          <SootSprite size={28} className="mb-2 mr-2" />

          {/* Interactive Totoro */}
          <motion.button
            type="button"
            onClick={playTune}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            animate={singing ? { rotate: [-2, 2, -2] } : { rotate: 0 }}
            transition={
              singing ? { duration: 1.2, repeat: Infinity, ease: 'easeInOut' } : undefined
            }
            aria-label="Tap Totoro for a gentle chime"
            className="relative cursor-pointer"
          >
            <Totoro size={155} />
            <AnimatePresence>
              {singing &&
                [0, 1, 2].map((i) => (
                  <motion.span
                    key={i}
                    initial={{ opacity: 0, y: 0 }}
                    animate={{
                      opacity: [0, 1, 0],
                      y: -80,
                      x: (i % 2 ? 1 : -1) * 16,
                    }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 2, repeat: Infinity, delay: i * 0.55 }}
                    className="absolute top-4 text-[var(--accent)]"
                    style={{ left: `${25 + i * 22}%` }}
                  >
                    <Music className="h-4 w-4" />
                  </motion.span>
                ))}
            </AnimatePresence>
          </motion.button>

          <SootSprite size={24} className="mb-1 ml-3" />
        </div>

        <p className="font-hand mt-2 text-lg text-[var(--ink-soft)]">
          {singing ? 'playing a gentle chime · tap Totoro to stop' : 'tap Totoro for a gentle chime'}
        </p>
      </Reveal>
    </section>
  );
}
