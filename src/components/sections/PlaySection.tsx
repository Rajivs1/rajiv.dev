import { useCallback, useEffect, useRef, useState } from 'react';
import { Play, RotateCcw, Trophy } from 'lucide-react';
import { Reveal, SectionHead } from '../ui/Reveal';

interface PlaySectionProps {
  night: boolean;
  onScoreChime?: () => void;
}

const BEST_KEY = 'rajiv-cat-dash-best';

export function PlaySection({ night, onScoreChime }: PlaySectionProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [phase, setPhase] = useState<'ready' | 'playing' | 'over'>('ready');
  const [score, setScore] = useState(0);
  const [best, setBest] = useState<number>(() =>
    Number(localStorage.getItem(BEST_KEY) || 0)
  );

  const nightRef = useRef(night);
  const chimeRef = useRef(onScoreChime);
  useEffect(() => {
    nightRef.current = night;
  }, [night]);
  useEffect(() => {
    chimeRef.current = onScoreChime;
  }, [onScoreChime]);

  const gameRef = useRef({
    catY: 140,
    catVy: 0,
    frame: 0,
    score: 0,
    items: [] as { x: number; y: number; kind: 'star' | 'storm'; r: number }[],
    running: false,
  });

  const flap = useCallback(() => {
    if (phase !== 'playing') return;
    gameRef.current.catVy = -5.6;
  }, [phase]);

  const startGame = useCallback(() => {
    gameRef.current = {
      catY: 140,
      catVy: -2,
      frame: 0,
      score: 0,
      items: [],
      running: true,
    };
    setScore(0);
    setPhase('playing');
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.isContentEditable
      ) {
        return;
      }
      if ((e.code === 'Space' || e.code === 'ArrowUp') && phase === 'playing') {
        e.preventDefault();
        flap();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [phase, flap]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;

    const drawCat = (x: number, y: number, vy: number) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(Math.max(-0.35, Math.min(0.4, vy * 0.05)));

      // Broomstick
      ctx.strokeStyle = '#b07d55';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(-24, 12);
      ctx.lineTo(24, 12);
      ctx.stroke();

      // Broom bristles
      ctx.fillStyle = '#e3a46f';
      ctx.beginPath();
      ctx.moveTo(-24, 12);
      ctx.lineTo(-34, 6);
      ctx.lineTo(-34, 18);
      ctx.closePath();
      ctx.fill();

      // Cat body & head
      ctx.fillStyle = '#161320';
      ctx.beginPath();
      ctx.arc(2, 0, 12, 0, Math.PI * 2);
      ctx.fill();

      // Ears
      ctx.beginPath();
      ctx.moveTo(-7, -8);
      ctx.lineTo(-9, -19);
      ctx.lineTo(0, -11);
      ctx.moveTo(4, -11);
      ctx.lineTo(11, -19);
      ctx.lineTo(12, -7);
      ctx.fill();

      // Eyes
      ctx.fillStyle = '#fffdf6';
      ctx.beginPath();
      ctx.arc(5, -2, 3.2, 0, Math.PI * 2);
      ctx.arc(11, -2, 2.8, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#161320';
      ctx.beginPath();
      ctx.arc(6, -2, 1.3, 0, Math.PI * 2);
      ctx.arc(11.5, -2, 1.2, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    };

    const loop = () => {
      rafId = requestAnimationFrame(loop);
      const W = canvas.width;
      const H = canvas.height;
      const g = gameRef.current;

      // Sky background
      const grad = ctx.createLinearGradient(0, 0, 0, H);
      if (nightRef.current) {
        grad.addColorStop(0, '#12133a');
        grad.addColorStop(1, '#3b2860');
      } else {
        grad.addColorStop(0, '#8cc4f2');
        grad.addColorStop(1, '#fce1ec');
      }
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, H);

      // Subtle decorative clouds
      ctx.fillStyle = nightRef.current
        ? 'rgba(196, 168, 255, 0.12)'
        : 'rgba(255, 255, 255, 0.55)';
      for (let i = 0; i < 4; i++) {
        const cx = ((i * 210 - (g.frame * 0.7) % 210) + W) % (W + 120) - 60;
        const cy = 48 + (i % 2) * 65;
        ctx.beginPath();
        ctx.arc(cx, cy, 22, 0, Math.PI * 2);
        ctx.arc(cx + 18, cy - 6, 18, 0, Math.PI * 2);
        ctx.arc(cx + 34, cy + 2, 16, 0, Math.PI * 2);
        ctx.fill();
      }

      if (g.running) {
        g.frame += 1;
        g.catVy += 0.28;
        g.catY += g.catVy;

        // Spawn stars (collectibles) & storm clouds (obstacles)
        if (g.frame % 48 === 0) {
          g.items.push({
            x: W + 24,
            y: 36 + Math.random() * (H - 72),
            kind: Math.random() > 0.38 ? 'star' : 'storm',
            r: 14,
          });
        }

        const catX = 96;
        for (let i = g.items.length - 1; i >= 0; i--) {
          const item = g.items[i];
          item.x -= 3.6 + Math.min(2.2, g.score * 0.015);

          const dist = Math.hypot(item.x - catX, item.y - g.catY);
          if (dist < item.r + 14) {
            if (item.kind === 'star') {
              g.score += 10;
              setScore(g.score);
              chimeRef.current?.();
              g.items.splice(i, 1);
              continue;
            } else {
              g.running = false;
              setPhase('over');
              setBest((prev) => {
                const next = Math.max(prev, g.score);
                localStorage.setItem(BEST_KEY, String(next));
                return next;
              });
              break;
            }
          }

          if (item.x < -30) {
            g.items.splice(i, 1);
          }
        }

        // Floor / ceiling bounds
        if (g.catY > H - 16 || g.catY < 16) {
          g.running = false;
          setPhase('over');
          setBest((prev) => {
            const next = Math.max(prev, g.score);
            localStorage.setItem(BEST_KEY, String(next));
            return next;
          });
        }
      }

      // Draw items
      g.items.forEach((item) => {
        if (item.kind === 'star') {
          ctx.fillStyle = '#fde047';
          ctx.beginPath();
          ctx.arc(item.x, item.y, 9, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#fffbeb';
          ctx.beginPath();
          ctx.arc(item.x - 2, item.y - 2, 3, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = '#475569';
          ctx.beginPath();
          ctx.arc(item.x, item.y, 13, 0, Math.PI * 2);
          ctx.arc(item.x + 11, item.y + 3, 10, 0, Math.PI * 2);
          ctx.arc(item.x - 10, item.y + 4, 10, 0, Math.PI * 2);
          ctx.fill();
          // Tiny lightning bolt
          ctx.strokeStyle = '#fbbf24';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(item.x, item.y + 8);
          ctx.lineTo(item.x - 4, item.y + 16);
          ctx.lineTo(item.x + 2, item.y + 16);
          ctx.lineTo(item.x - 2, item.y + 23);
          ctx.stroke();
        }
      });

      drawCat(96, g.catY, g.catVy);
    };

    loop();
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <section id="play" className="mx-auto max-w-5xl px-5 py-24 sm:px-8">
      <SectionHead
        chapter="arcade break"
        tag="cat delivery dash"
        title={
          <>
            take a <em className="italic text-[var(--accent)]">flight</em> break
          </>
        }
        lede="Press Space, Up Arrow, or tap the sky to fly! Collect golden cloud-packets (+10) and dodge storm clouds."
      />

      <Reveal className="glass-card-ghibli overflow-hidden p-4 sm:p-6">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3 text-xs font-semibold">
          <div className="flex items-center gap-4">
            <span className="rounded-full border border-[var(--glass-border)] bg-[var(--glass)] px-3.5 py-1 text-[var(--ink)]">
              Score: <strong className="text-[var(--accent)]">{score}</strong>
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--glass-border)] bg-[var(--glass)] px-3.5 py-1 text-[var(--ink)]">
              <Trophy className="h-3.5 w-3.5 text-amber-400" />
              Best: <strong>{best}</strong>
            </span>
          </div>
          <span className="font-hand text-lg text-[var(--accent)]">
            space / click / tap to fly
          </span>
        </div>

        <div className="relative overflow-hidden rounded-2xl border border-[var(--glass-border)]">
          <canvas
            ref={canvasRef}
            width={760}
            height={300}
            onClick={phase === 'playing' ? flap : startGame}
            className="block h-[240px] w-full cursor-pointer sm:h-[300px]"
          />

          {phase !== 'playing' && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#0b0e1e]/45 p-6 text-center backdrop-blur-[3px]">
              <p className="font-display text-3xl font-semibold text-white">
                {phase === 'over' ? `Flight Complete · ${score} pts` : 'Cat Delivery Dash'}
              </p>
              <p className="mt-1 text-xs text-white/80">
                {phase === 'over'
                  ? 'Ready for another run across the sky?'
                  : 'Collect stars & dodge storm clouds.'}
              </p>
              <button
                type="button"
                onClick={startGame}
                className="mt-4 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#7c3aed] to-[#ff7eb3] px-6 py-2.5 text-xs font-semibold text-white shadow-lg transition hover:scale-105"
              >
                {phase === 'over' ? (
                  <>
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>Play Again</span>
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5" />
                    <span>Start Flight</span>
                  </>
                )}
              </button>
            </div>
          )}
        </div>
      </Reveal>
    </section>
  );
}
