import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function ParticlesBg() {
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    setParticles(
      Array.from({ length: 30 }, (_, i) => ({
        id: i, x: Math.random() * 100, y: Math.random() * 100,
        size: Math.random() * 2.5 + 0.5, duration: Math.random() * 25 + 15,
        delay: Math.random() * 10, opacity: Math.random() * 0.1 + 0.02,
      }))
    );
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      <div className="absolute w-[600px] h-[600px] rounded-full opacity-[0.04]"
        style={{ background: "radial-gradient(circle, rgba(78,31,53,0.8) 0%, transparent 70%)", top: "10%", left: "-10%" }} />
      <div className="absolute w-[500px] h-[500px] rounded-full opacity-[0.03]"
        style={{ background: "radial-gradient(circle, rgba(101,45,71,0.6) 0%, transparent 70%)", bottom: "5%", right: "-8%" }} />
      <div className="absolute w-[400px] h-[400px] rounded-full opacity-[0.025]"
        style={{ background: "radial-gradient(circle, rgba(62,31,53,0.5) 0%, transparent 70%)", top: "50%", left: "50%", transform: "translate(-50%, -50%)" }} />
      {particles.map((p) => (
        <motion.div key={p.id} className="absolute rounded-full bg-burgundy-400"
          style={{ width: p.size, height: p.size, left: `${p.x}%`, top: `${p.y}%`, opacity: p.opacity }}
          animate={{ y: [0, -25, 0, 18, 0], x: [0, 12, -8, 4, 0] }}
          transition={{ duration: p.duration, repeat: Infinity, delay: p.delay, ease: "easeInOut" }} />
      ))}
    </div>
  );
}