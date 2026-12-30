import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Moon, Sun } from 'lucide-react';
import { CatCompanion } from '../art/CatCompanion';

interface RoomCompanionProps {
  night: boolean;
  onToggleTheme: () => void;
}

const QUIPS = [
  'psst. he builds full-stack apps, explores Azure & travels the Himalayas. i am just a cat.',
  'try the café corner! you can print a polaroid of your drink & ramen.',
  'spin the dial on the travel door to visit Bihar, Delhi, Manali & Tungnath.',
  'click the sun/moon up top to watch the stars & aurora appear.',
];

export function RoomCompanion({ night, onToggleTheme }: RoomCompanionProps) {
  const [line, setLine] = useState<string | null>(null);
  const [idx, setIdx] = useState(0);
  const [mood, setMood] = useState<'idle' | 'happy' | 'wave'>('idle');

  useEffect(() => {
    const t1 = window.setTimeout(() => {
      setLine("welcome to Rajiv's corner of the sky. tap me anytime!");
      setMood('wave');
    }, 1400);
    const t2 = window.setTimeout(() => setMood('idle'), 4200);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, []);

  useEffect(() => {
    if (!line) return;
    const t = window.setTimeout(() => setLine(null), 5500);
    return () => window.clearTimeout(t);
  }, [line, idx]);

  const talk = () => {
    setLine(QUIPS[idx % QUIPS.length]);
    setIdx((prev) => prev + 1);
    setMood('happy');
    window.setTimeout(() => setMood('idle'), 900);
  };

  return (
    <div className="fixed bottom-3 right-4 z-40 flex flex-col items-end gap-2">
      <AnimatePresence>
        {line && (
          <motion.div
            key={line}
            initial={{ opacity: 0, y: 10, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6 }}
            className="font-hand max-w-[235px] rounded-2xl bg-[#fffdf8] px-4 py-2.5 text-lg leading-snug text-[#2a2440] shadow-xl"
          >
            <p>{line}</p>
            <button
              type="button"
              onClick={onToggleTheme}
              className="mt-1.5 inline-flex items-center gap-1 font-sans text-[11px] font-bold text-[#7c3aed] hover:underline"
            >
              {night ? <Sun className="h-3 w-3" /> : <Moon className="h-3 w-3" />}
              <span>{night ? 'Switch to Day Sky' : 'Switch to Night Sky'}</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        onClick={talk}
        aria-label="Talk to sky cat companion"
        whileHover={{ y: -6, rotate: -3 }}
        whileTap={{ scale: 0.92, rotate: 4 }}
        className="cursor-pointer drop-shadow-[0_10px_18px_rgba(0,0,0,0.35)]"
      >
        <CatCompanion size={78} mood={mood} />
      </motion.button>
    </div>
  );
}
