import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const COLORS = [
  "bg-burgundy-300/70", "bg-burgundy-400/60", "bg-burgundy-500/50",
  "bg-cream-200/60", "bg-cream-300/50", "bg-burgundy-200/70",
  "bg-warm-300/40", "bg-warm-400/30",
];
const SHAPES = ["rounded-full", "rounded-sm", "rounded-none"];

export default function Confetti({ count = 80, duration = 6 }) {
  const [pieces, setPieces] = useState([]);

  useEffect(() => {
    setPieces(
      Array.from({ length: count }, (_, i) => ({
        id: i, x: Math.random() * 100, delay: Math.random() * 2,
        size: Math.random() * 8 + 4,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        shape: SHAPES[Math.floor(Math.random() * SHAPES.length)],
        rotation: Math.random() * 360, drift: (Math.random() - 0.5) * 200,
        dur: duration + Math.random() * 3,
      }))
    );
  }, [count, duration]);

  return (
    <div className="fixed inset-0 pointer-events-none z-[60] overflow-hidden">
      {pieces.map((p) => (
        <motion.div key={p.id} className={`absolute ${p.color} ${p.shape}`}
          style={{ left: `${p.x}%`, width: p.size, height: p.size * (p.shape === "rounded-none" ? 0.4 : 1), top: -20 }}
          initial={{ y: -20, x: 0, rotate: 0, opacity: 1 }}
          animate={{ y: ["-5vh", "110vh"], x: [0, p.drift, p.drift * 0.5], rotate: [0, p.rotation, p.rotation * 2], opacity: [0, 1, 1, 0.8, 0] }}
          transition={{ duration: p.dur, delay: p.delay, ease: "easeIn", repeat: Infinity, repeatDelay: Math.random() * 2 }} />
      ))}
      {Array.from({ length: 12 }).map((_, i) => (
        <motion.div key={`s-${i}`} className="absolute w-1.5 h-1.5 rounded-full bg-cream-100/40"
          style={{ left: `${10 + Math.random() * 80}%`, top: `${10 + Math.random() * 60}%` }}
          animate={{ scale: [0, 1.5, 0], opacity: [0, 0.8, 0] }}
          transition={{ duration: 1.5, delay: i * 0.5 + Math.random() * 3, repeat: Infinity, repeatDelay: 3 + Math.random() * 4 }} />
      ))}
    </div>
  );
}