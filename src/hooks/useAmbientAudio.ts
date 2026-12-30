import { useCallback, useEffect, useRef, useState } from 'react';

const CHIME_NOTES = [523.25, 587.33, 659.25, 783.99, 880.0];

export function useAmbientAudio() {
  const [enabled, setEnabled] = useState(false);
  const ctxRef = useRef<AudioContext | null>(null);
  const rainGainRef = useRef<GainNode | null>(null);
  const rainSourceRef = useRef<AudioBufferSourceNode | null>(null);

  const stopRain = useCallback(() => {
    const ctx = ctxRef.current;
    const gain = rainGainRef.current;
    if (ctx && gain) {
      gain.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.2);
    }
    window.setTimeout(() => {
      try {
        rainSourceRef.current?.stop();
        rainSourceRef.current?.disconnect();
      } catch {
        // Ignore already-stopped source
      }
      rainSourceRef.current = null;
      rainGainRef.current = null;
    }, 350);
  }, []);

  const startRain = useCallback(() => {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    if (!ctxRef.current) {
      ctxRef.current = new AudioCtx();
    }
    const ctx = ctxRef.current;
    if (ctx.state === 'suspended') {
      void ctx.resume();
    }

    if (rainSourceRef.current) return;

    // Generate 3 seconds of soft filtered rain noise
    const bufferSize = ctx.sampleRate * 3;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let lastOut = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      data[i] = (lastOut + 0.035 * white) / 1.035;
      lastOut = data[i];
      data[i] *= 1.8;
    }

    const source = ctx.createBufferSource();
    source.buffer = buffer;
    source.loop = true;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 680;
    filter.Q.value = 0.65;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, ctx.currentTime);
    gain.gain.setTargetAtTime(0.06, ctx.currentTime, 0.4);

    source.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    source.start();

    rainSourceRef.current = source;
    rainGainRef.current = gain;
  }, []);

  const playChime = useCallback(
    (noteIdx?: number) => {
      if (!enabled || !ctxRef.current) return;
      const ctx = ctxRef.current;
      if (ctx.state === 'suspended') return;

      const freq =
        CHIME_NOTES[
          noteIdx !== undefined
            ? noteIdx % CHIME_NOTES.length
            : Math.floor(Math.random() * CHIME_NOTES.length)
        ];

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      gain.gain.setValueAtTime(0.045, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.28);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.3);
    },
    [enabled]
  );

  const toggle = useCallback(() => {
    setEnabled((prev) => {
      const next = !prev;
      if (next) {
        startRain();
      } else {
        stopRain();
      }
      return next;
    });
  }, [startRain, stopRain]);

  useEffect(() => {
    return () => {
      stopRain();
      if (ctxRef.current) {
        void ctxRef.current.close();
      }
    };
  }, [stopRain]);

  return { enabled, toggle, playChime };
}
