import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin } from 'lucide-react';
import { DoorFrame, DoorPanel } from '../art/WonderDoor';
import { Reveal, SectionHead } from '../ui/Reveal';

interface PlaceItem {
  label: string;
  kind: string;
  color: string;
  text: string;
  scene:
    | 'plains'
    | 'delhi'
    | 'garden'
    | 'peaks'
    | 'ridge'
    | 'monastery'
    | 'temple'
    | 'bridge'
    | 'alpine';
}

const PLACES: PlaceItem[] = [
  {
    label: 'Bihar',
    kind: 'Home, Always',
    color: '#e07a5f',
    text: 'Where home is — roots, family, warm evenings, and the place I always come back to.',
    scene: 'plains',
  },
  {
    label: 'Delhi',
    kind: 'Currently Living',
    color: '#8b5cf6',
    text: 'Where I live and work right now — navigating tech, cloud engineering, and NCR life.',
    scene: 'delhi',
  },
  {
    label: 'Bengaluru',
    kind: 'Tech & Cafés',
    color: '#52b788',
    text: 'Tree-lined streets, filter coffee, and the buzzing energy of India’s tech capital.',
    scene: 'garden',
  },
  {
    label: 'Manali',
    kind: 'Mountain Escape',
    color: '#38bdf8',
    text: 'Crisp cedar air, winding river roads, and snow-dusted Himalayan valleys.',
    scene: 'peaks',
  },
  {
    label: 'Triund',
    kind: 'Ridge Trek',
    color: '#22d3ee',
    text: 'Steep forest trails opening up to dramatic Dhauladhar ridges under a wide sky.',
    scene: 'ridge',
  },
  {
    label: 'Dharamsala',
    kind: 'Hills & Calm',
    color: '#f4a261',
    text: 'Misty mornings, prayer flags in the breeze, and quiet hillside viewpoints.',
    scene: 'monastery',
  },
  {
    label: 'Bhubaneswar',
    kind: 'Temple City',
    color: '#e9c46a',
    text: 'Ancient sandstone architecture, coastal warmth, and timeless Kalinga heritage.',
    scene: 'temple',
  },
  {
    label: 'Rishikesh',
    kind: 'Ganga & Ghats',
    color: '#2a9d8f',
    text: 'Emerald river currents, suspension bridges, and peaceful evening aartis.',
    scene: 'bridge',
  },
  {
    label: 'Tungnath',
    kind: 'Alpine Summit',
    color: '#a78bfa',
    text: 'High-altitude stone trails above the clouds leading to one of the highest Shiva temples.',
    scene: 'alpine',
  },
];

function PlaceScene({ scene, color }: { scene: PlaceItem['scene']; color: string }) {
  return (
    <svg viewBox="0 0 240 360" className="h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id={`bg-${scene}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.65" />
          <stop offset="55%" stopColor="#ffc8a2" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#fde68a" stopOpacity="0.9" />
        </linearGradient>
      </defs>
      <rect width="240" height="360" fill={`url(#bg-${scene})`} />
      <circle cx="120" cy="145" r="46" fill="#fff8dc" opacity="0.9" />

      {scene === 'peaks' || scene === 'ridge' || scene === 'alpine' ? (
        <>
          <polygon points="0,280 78,135 160,280" fill="#5c708a" />
          <polygon points="90,280 172,120 240,280" fill="#3e5169" />
          <polygon points="78,135 58,170 98,170" fill="#ffffff" opacity="0.9" />
          <polygon points="172,120 150,158 194,158" fill="#ffffff" opacity="0.9" />
          <rect y="275" width="240" height="85" fill="#77b6d6" />
          <polygon points="150,290 170,290 162,272" fill="#e07a5f" />
        </>
      ) : scene === 'delhi' || scene === 'temple' ? (
        <>
          <rect x="76" y="150" width="88" height="125" rx="4" fill="#d9c6b0" />
          <path d="M100 275 L100 195 Q120 165 140 195 L140 275 Z" fill="#fff4d6" />
          <rect x="64" y="138" width="112" height="16" rx="3" fill="#c0ab94" />
          <rect y="275" width="240" height="85" fill="#7ec88b" />
        </>
      ) : scene === 'bridge' ? (
        <>
          <path d="M0 215 Q120 160 240 215" stroke="#3b4d63" strokeWidth="5" fill="none" />
          <path d="M35 140 L35 260 M205 140 L205 260" stroke="#3b4d63" strokeWidth="7" />
          <rect y="255" width="240" height="105" fill="#72b5d8" />
          <polygon points="145,295 178,295 164,274" fill="#fff8ec" />
        </>
      ) : (
        <>
          <path d="M0 235 Q120 190 240 235" stroke="#4c5c75" strokeWidth="5" fill="none" />
          <line x1="65" y1="155" x2="65" y2="255" stroke="#4c5c75" strokeWidth="6" />
          <line x1="175" y1="155" x2="175" y2="255" stroke="#4c5c75" strokeWidth="6" />
          <rect y="255" width="240" height="105" fill="#82c2df" />
          <polygon points="148,302 180,302 166,282" fill="#8b5a2b" />
        </>
      )}
    </svg>
  );
}

function Dial({ idx, onPick }: { idx: number; onPick: (i: number) => void }) {
  const n = PLACES.length;
  const seg = 360 / n;
  const wedge = (i: number) => {
    const a0 = ((i * seg - 90) * Math.PI) / 180;
    const a1 = (((i + 1) * seg - 90) * Math.PI) / 180;
    const r = 44;
    return `M50 50 L${50 + r * Math.cos(a0)} ${50 + r * Math.sin(a0)} A${r} ${r} 0 0 1 ${50 + r * Math.cos(a1)} ${50 + r * Math.sin(a1)} Z`;
  };

  return (
    <svg
      viewBox="0 0 100 100"
      className="mb-3 h-24 w-24 drop-shadow-xl"
      role="group"
      aria-label="Howl's door dial"
    >
      <circle cx="50" cy="50" r="48" fill="#5b3d26" />
      {PLACES.map((p, i) => (
        <path
          key={p.label}
          d={wedge(i)}
          fill={p.color}
          opacity={i === idx ? 1 : 0.72}
          className="cursor-pointer transition-opacity hover:opacity-100"
          onClick={() => onPick(i)}
          role="button"
          aria-label={p.label}
          tabIndex={0}
          onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onPick(i)}
        />
      ))}
      <motion.g
        animate={{ rotate: idx * seg + seg / 2 }}
        style={{ originX: '50px', originY: '50px' }}
        transition={{ type: 'spring', stiffness: 90, damping: 12 }}
      >
        <path
          d="M50 50 L50 10"
          stroke="#fff6e0"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </motion.g>
      <circle cx="50" cy="50" r="9" fill="#caa36a" stroke="#5b3d26" strokeWidth="2" />
    </svg>
  );
}

export function TravelSection() {
  const [idx, setIdx] = useState(0);
  const place = PLACES[idx];
  const next = () => setIdx((i) => (i + 1) % PLACES.length);

  return (
    <section id="travels" className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
      <SectionHead
        chapter="travel log"
        tag="howl's moving castle"
        title={
          <>
            a door that opens <em className="italic text-[var(--accent)]">anywhere</em>
          </>
        }
        lede="Spin the dial on Howl's door. Rooted in Bihar, currently living in Delhi, and wandering through Bengaluru, Manali, Triund, Dharamsala, Bhubaneswar, Rishikesh, and Tungnath."
      />

      <div className="grid items-center gap-10 md:grid-cols-[300px_1fr]">
        {/* Dial + Vine-framed Portal Door */}
        <Reveal className="flex flex-col items-center">
          <Dial idx={idx} onPick={setIdx} />

          <button
            type="button"
            onClick={next}
            aria-label="Open the door to the next place"
            className="relative h-[360px] w-[240px] cursor-pointer"
            style={{ perspective: '1000px' }}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={place.label}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="absolute inset-0 overflow-hidden rounded-t-[120px]"
              >
                <PlaceScene scene={place.scene} color={place.color} />
              </motion.div>
            </AnimatePresence>

            <motion.span
              key={`door-${idx}`}
              initial={{ rotateY: 0 }}
              animate={{ rotateY: -72 }}
              transition={{ delay: 0.2, duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: 'left center' }}
              className="absolute inset-0 block overflow-hidden rounded-t-[120px] shadow-2xl"
            >
              <DoorPanel />
            </motion.span>

            <DoorFrame />
          </button>

          <p className="font-hand mt-8 text-2xl text-[var(--accent)]">
            tap the door or turn the dial
          </p>
        </Reveal>

        {/* Destination Card + Perforated Postage Stamps */}
        <div className="space-y-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={place.label}
              initial={{ opacity: 0, x: 26 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -26 }}
              transition={{ duration: 0.25 }}
              className="glass-card-ghibli border-l-4 p-6 sm:p-8"
              style={{ borderLeftColor: place.color }}
            >
              <span
                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider"
                style={{ color: place.color }}
              >
                <MapPin className="h-3.5 w-3.5" />
                {place.kind}
              </span>
              <h3 className="font-display mt-1.5 text-3xl font-semibold text-[var(--ink)] sm:text-4xl">
                {place.label}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--ink-soft)] sm:text-base">
                {place.text}
              </p>
            </motion.div>
          </AnimatePresence>

          <div className="flex flex-wrap gap-3.5">
            {PLACES.map((p, i) => (
              <button
                key={p.label}
                type="button"
                onClick={() => setIdx(i)}
                aria-label={p.label}
                title={p.label}
                style={{
                  transform: `rotate(${(i % 2 ? 1 : -1) * (2.5 + (i % 3))}deg)`,
                }}
                className={`pstamp ${i === idx ? 'on' : ''}`}
              >
                <div className="h-full w-full overflow-hidden rounded-sm">
                  <PlaceScene scene={p.scene} color={p.color} />
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
