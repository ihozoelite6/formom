import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SparklesIcon, ArrowRightIcon } from "../components/SVGIcons";

// 10 Emotional Backgrounds with Motion Metadata
const SLIDES = [
  { url: "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?w=1920&q=90", type: "zoom-in" },
  { url: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=1920&q=90", type: "pan-right" },
  { url: "https://images.unsplash.com/photo-1526047932273-341f2a7631f9?w=1920&q=90", type: "zoom-out" },
  { url: "https://images.unsplash.com/photo-1516733968668-dbdce4c0611f?w=1920&q=90", type: "pan-left" },
  { url: "https://images.unsplash.com/photo-1464852047516-e505299d6911?w=1920&q=90", type: "drift-up" },
  { url: "https://images.unsplash.com/photo-1550948390-6eb7fa773072?w=1920&q=90", type: "rotate-slow" },
  { url: "https://images.unsplash.com/photo-1494336021217-299002f69d32?w=1920&q=90", type: "blur-to-clear" },
  { url: "https://images.unsplash.com/photo-1519378733441-db78311a3e48?w=1920&q=90", type: "diagonal-zoom" },
  { url: "https://images.unsplash.com/photo-1533616688419-b7a585564566?w=1920&q=90", type: "depth-pan" },
  { url: "https://images.unsplash.com/photo-1518199266791-bd373292e949?w=1920&q=90", type: "soft-pulse" },
];

/**
 * High-End Letter-by-Letter Reveal
 */
const RevealText = ({ text, className, delay = 0, onComplete, stagger = 0.04 }) => {
  const words = text.split(" ");
  return (
    <motion.span
      className={className}
      initial="hidden"
      animate="visible"
      variants={{
        visible: { transition: { delayChildren: delay, staggerChildren: stagger } },
      }}
      onAnimationComplete={onComplete}
    >
      {words.map((word, wordIdx) => (
        <span key={wordIdx} className="inline-block whitespace-nowrap mr-[0.25em]">
          {Array.from(word).map((char, charIdx) => (
            <motion.span
              key={charIdx}
              className="inline-block origin-bottom"
              variants={{
                hidden: { opacity: 0, y: 20, rotateX: -90, filter: "blur(10px)" },
                visible: { opacity: 1, y: 0, rotateX: 0, filter: "blur(0px)" },
              }}
              transition={{ duration: 0.8, ease: [0.2, 0.65, 0.3, 0.9] }}
            >
              {char}
            </motion.span>
          ))}
        </span>
      ))}
    </motion.span>
  );
};

export default function WelcomePage({ onNext }) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [phase, setPhase] = useState("subtitle");

  useEffect(() => {
    const slideTimer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
    }, 6000);
    return () => clearInterval(slideTimer);
  }, []);

  const bgVariants = {
    "zoom-in": { initial: { scale: 1, opacity: 0 }, animate: { scale: 1.15, opacity: 0.6 } },
    "pan-right": { initial: { x: "-5%", scale: 1.1, opacity: 0 }, animate: { x: "5%", opacity: 0.6 } },
    "zoom-out": { initial: { scale: 1.2, opacity: 0 }, animate: { scale: 1, opacity: 0.6 } },
    "pan-left": { initial: { x: "5%", scale: 1.1, opacity: 0 }, animate: { x: "-5%", opacity: 0.6 } },
    "drift-up": { initial: { y: "5%", scale: 1.05, opacity: 0 }, animate: { y: "-5%", opacity: 0.6 } },
    "rotate-slow": { initial: { rotate: -2, scale: 1.2, opacity: 0 }, animate: { rotate: 2, opacity: 0.6 } },
    "blur-to-clear": { initial: { filter: "blur(20px)", scale: 1.1, opacity: 0 }, animate: { filter: "blur(0px)", opacity: 0.6 } },
    "diagonal-zoom": { initial: { x: "-3%", y: "-3%", scale: 1, opacity: 0 }, animate: { x: "3%", y: "3%", scale: 1.1, opacity: 0.6 } },
    "depth-pan": { initial: { scale: 1.3, x: "2%", opacity: 0 }, animate: { scale: 1.1, x: "-2%", opacity: 0.6 } },
    "soft-pulse": { initial: { scale: 1.05, opacity: 0 }, animate: { scale: [1.05, 1.1, 1.05], opacity: 0.6 } },
  };

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.05, filter: "blur(15px)" }}
      className="fixed inset-0 z-10 flex flex-col items-center justify-center px-6 overflow-hidden bg-black"
    >
      {/* --- BACKGROUND ENGINE --- */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            variants={bgVariants[SLIDES[currentSlide].type]}
            initial="initial"
            animate="animate"
            exit={{ opacity: 0 }}
            transition={{ duration: 6, ease: "linear" }}
            className="absolute inset-0"
          >
            <img src={SLIDES[currentSlide].url} alt="" className="w-full h-full object-cover grayscale-[15%]" />
          </motion.div>
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-burgundy-950/20 to-black/90" />
        <div className="absolute inset-0 bg-black/40 backdrop-blur-[1px]" />
      </div>

      {/* --- EDITORIAL FRAME --- */}
      <motion.div 
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1, duration: 2 }} 
        className="absolute inset-6 sm:inset-12 border border-white/10 pointer-events-none z-10" 
      />

      {/* --- CONTENT AREA --- */}
      <div className="w-full max-w-6xl mx-auto relative z-20 flex flex-col items-center justify-center text-center">
        
        {/* 1. Subtitle Reveal */}
        <div className="h-8 mb-4">
          <RevealText 
            text="A Tribute of Infinite Love" 
            className="text-burgundy-400 font-bold uppercase tracking-[0.5em] text-[10px] sm:text-xs"
            delay={0.8}
            onComplete={() => setPhase("title")}
          />
        </div>

        {/* 2. Main Title - Responsive sizing to prevent overflow */}
        <div className="min-h-[120px] sm:min-h-[160px] md:min-h-[200px] flex items-center justify-center w-full px-4">
           {phase !== "subtitle" && (
              <RevealText 
                text="Dear Mama" 
                className="font-display text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-extrabold tracking-tighter text-white drop-shadow-2xl text-transparent bg-clip-text bg-gradient-to-b from-white via-cream-100 to-burgundy-300"
                stagger={0.1}
                onComplete={() => setPhase("body")}
              />
           )}
        </div>

        {/* 3. Body Text - Max width constrained for readability */}
        <div className="min-h-[80px] sm:min-h-[100px] max-w-3xl mt-6 sm:mt-10 px-2">
          {phase === "body" || phase === "cta" ? (
             <RevealText 
              text="This is a small gift from the depths of my heart, crafted with nothing but love and endless gratitude for everything you are." 
              className="text-cream-100/90 text-lg sm:text-2xl md:text-3xl font-medium leading-relaxed italic drop-shadow-lg"
              stagger={0.02}
              onComplete={() => setPhase("cta")}
            />
          ) : null}
        </div>

        {/* 4. CTA Reveal */}
        <AnimatePresence>
          {phase === "cta" && (
            <motion.div 
              initial={{ opacity: 0, y: 40 }} 
              animate={{ opacity: 1, y: 0 }} 
              transition={{ duration: 1.2, ease: "easeOut" }}
              className="mt-12 sm:mt-20 flex flex-col items-center w-full"
            >
              {/* Divider Line */}
              <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} className="flex items-center gap-6 mb-12">
                <div className="h-px w-16 sm:w-32 bg-gradient-to-r from-transparent via-burgundy-500/50 to-transparent" />
                <SparklesIcon className="w-6 h-6 text-burgundy-400 animate-pulse" />
                <div className="h-px w-16 sm:w-32 bg-gradient-to-l from-transparent via-burgundy-500/50 to-transparent" />
              </motion.div>

              <motion.button
                whileHover={{ scale: 1.05, backgroundColor: "rgba(159, 18, 57, 0.5)" }}
                whileTap={{ scale: 0.95 }}
                onClick={onNext}
                className="group relative inline-flex items-center gap-6 bg-burgundy-800/40 backdrop-blur-3xl text-white border border-white/20 px-10 sm:px-16 py-4 sm:py-6 text-xs sm:text-sm tracking-[0.4em] uppercase font-bold transition-all duration-500 rounded-full shadow-[0_20px_60px_rgba(0,0,0,0.6)] overflow-hidden"
              >
                <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-[shimmer_2s_infinite]" />
                <span className="relative z-10">Enter My Heart</span>
                <ArrowRightIcon className="w-5 h-5 sm:w-6 sm:h-6 relative z-10 transition-transform group-hover:translate-x-3" />
              </motion.button>
              
              <p className="mt-8 text-white/30 text-[9px] tracking-[0.3em] font-bold uppercase">Experience with Audio</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Custom Keyframes for Shimmer */}
      <style jsx>{`
        @keyframes shimmer { 
          100% { transform: translateX(100%); } 
        }
      `}</style>
    </motion.section>
  );
}