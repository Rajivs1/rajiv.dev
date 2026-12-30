import { useEffect } from 'react';

const COLORS = ['#8a5cf6', '#ff7eb3', '#38bdf8', '#fde68a'];

export function CursorTrail() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;

    let last = 0;
    const onMove = (e: MouseEvent) => {
      const now = performance.now();
      if (now - last < 45) return;
      last = now;

      const dot = document.createElement('span');
      dot.className = 'trail-dot';
      const size = 6 + Math.random() * 6;
      const color = COLORS[Math.floor(Math.random() * COLORS.length)];
      dot.style.left = `${e.clientX}px`;
      dot.style.top = `${e.clientY}px`;
      dot.style.width = `${size}px`;
      dot.style.height = `${size}px`;
      dot.style.borderRadius = '9999px';
      dot.style.background = color;
      dot.style.boxShadow = `0 0 10px ${color}`;
      dot.style.setProperty('--dx', `${(Math.random() - 0.5) * 38}px`);
      dot.style.setProperty('--dy', `${14 + Math.random() * 26}px`);
      dot.style.setProperty('--rot', `${(Math.random() - 0.5) * 180}deg`);
      document.body.appendChild(dot);

      window.setTimeout(() => dot.remove(), 1300);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  return null;
}
