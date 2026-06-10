import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HeartIcon, SparklesIcon } from "../components/SVGIcons";

const contextMessages = {
  110: "For every sacrifice you made",
  90: "For every warm meal you cooked",
  70: "For every prayer you whispered",
  50: "For every tear you wiped away",
  30: "For every sleepless night",
  15: "For being my safe place",
  8: "For your unconditional love",
  3: "For being you, Mama",
  1: "The greatest reason is…",
};

export default function CountdownPage({ onNext }) {
  const [count, setCount] = useState(110);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    if (count <= 0) {
      setTimeout(onNext, 1000);
      return;
    }
    if (contextMessages[count]) setMsg(contextMessages[count]);

    let speed;
    if (count > 80) speed = 60;
    else if (count > 50) speed = 45;
    else if (count > 20) speed = 35;
    else if (count > 5) speed = 90;
    else speed = 500;

    const t = setTimeout(() => setCount((c) => c - 1), speed);
    return () => clearTimeout(t);
  }, [count, onNext]);

  const progress = ((110 - count) / 110) * 100;

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.15, filter: "blur(12px)" }}
      transition={{ duration: 0.8 }}
      className="fixed inset-0 flex items-center justify-center px-6 overflow-hidden bg-black z-10"
    >
      {/* Cinematic Background Layer */}
      <div className="absolute inset-0 z-0">
        <motion.div 
          initial={{ scale: 1.1 }} 
          animate={{ scale: 1 }} 
          transition={{ duration: 25, repeat: Infinity, repeatType: "reverse" }}
          className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1505932794465-147d1f1b2c97?q=80&w=2070')] bg-cover bg-center opacity-40 grayscale-[30%]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-black/90" />
      </div>

      <div className="absolute inset-4 sm:inset-8 border border-white/5 pointer-events-none z-[1]" />

      <div className="text-center w-full max-w-2xl mx-auto relative z-[5]">
        <motion.p 
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}
          className="text-burgundy-400 font-bold uppercase tracking-[0.4em] text-xs sm:text-sm mb-12 drop-shadow-md"
        >
          {count > 0 ? "Counting the reasons I love you" : "Every single one"}
        </motion.p>

        <div className="relative mb-14">
          <AnimatePresence mode="popLayout">
            <motion.span 
              key={count} 
              initial={{ opacity: 0, y: -25, scale: 0.85 }} 
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 25, scale: 0.85 }} 
              transition={{ duration: 0.12 }}
              className={`font-display text-8xl sm:text-9xl md:text-[11rem] font-extrabold block leading-none tabular-nums drop-shadow-2xl
                ${count <= 3 ? "text-burgundy-400" : count <= 10 ? "text-burgundy-300" : "text-white"}`}
            >
              {count}
            </motion.span>
          </AnimatePresence>

          {count <= 8 && count > 0 && (
            <motion.div className="absolute inset-0 flex items-center justify-center pointer-events-none" animate={{ scale: [1, 1.1, 1] }} transition={{ duration: 1, repeat: Infinity }}>
              <HeartIcon className="w-28 h-28 sm:w-40 sm:h-40 text-burgundy-600/40 blur-sm" />
            </motion.div>
          )}
        </div>

        <div className="w-full max-w-sm mx-auto mb-10">
          <div className="h-1.5 bg-white/10 rounded-full overflow-hidden relative backdrop-blur-sm">
            <motion.div 
              className="absolute inset-y-0 left-0 bg-gradient-to-r from-burgundy-600 to-burgundy-400 rounded-full" 
              animate={{ width: `${progress}%` }} 
              transition={{ duration: 0.08 }} 
            />
          </div>
        </div>

        <div className="h-16 flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.p 
              key={msg} 
              initial={{ opacity: 0, y: 10 }} 
              animate={{ opacity: 1, y: 0 }} 
              exit={{ opacity: 0, y: -10 }} 
              transition={{ duration: 0.4 }}
              className="text-white text-lg sm:text-xl md:text-2xl italic font-medium drop-shadow-lg leading-relaxed"
            >
              {msg}
            </motion.p>
          </AnimatePresence>
        </div>

        {count <= 3 && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-center gap-4 mt-8">
            <SparklesIcon className="w-5 h-5 text-burgundy-400 animate-pulse" />
            <SparklesIcon className="w-6 h-6 text-cream-200 animate-pulse delay-75" />
            <SparklesIcon className="w-5 h-5 text-burgundy-400 animate-pulse delay-150" />
          </motion.div>
        )}
      </div>
    </motion.section>
  );
}