import { useEffect, useRef } from "react";

export default function ThankYouSound({ play = false }) {
  const ctxRef = useRef(null);
  const doneRef = useRef(false);

  useEffect(() => {
    if (!play || doneRef.current) return;
    doneRef.current = true;

    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      ctxRef.current = ctx;

      const note = (freq, start, dur, vol = 0.12) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const filter = ctx.createBiquadFilter();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, ctx.currentTime + start);
        filter.type = "lowpass";
        filter.frequency.setValueAtTime(2000, ctx.currentTime + start);
        gain.gain.setValueAtTime(0, ctx.currentTime + start);
        gain.gain.linearRampToValueAtTime(vol, ctx.currentTime + start + 0.08);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + start + dur);
        osc.connect(filter).connect(gain).connect(ctx.destination);
        osc.start(ctx.currentTime + start);
        osc.stop(ctx.currentTime + start + dur);
      };

      note(523.25, 0, 1.5, 0.1);
      note(659.25, 0.15, 1.4, 0.08);
      note(783.99, 0.3, 1.3, 0.07);
      note(1046.5, 0.5, 1.8, 0.06);
      note(440, 0.8, 2, 0.06);
      note(554.37, 1.0, 1.8, 0.05);
      note(659.25, 1.2, 2.2, 0.06);
      note(523.25, 1.8, 3, 0.08);
      note(659.25, 2.0, 2.8, 0.06);
      note(783.99, 2.2, 2.5, 0.05);
      note(130.81, 0.2, 3.5, 0.05);
      note(164.81, 1.5, 3, 0.04);
    } catch (e) {
      console.log("Audio not supported");
    }

    return () => { ctxRef.current?.close().catch(() => {}); };
  }, [play]);

  return null;
}