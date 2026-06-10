import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  SparklesIcon, HeartIcon, ArrowRightIcon, BookIcon, CheckIcon, CloseIcon
} from "../components/SVGIcons";

// 10 Curated Editorial Backgrounds
const SLIDES = [
  { url: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=1920&q=90", type: "zoom-in" },
  { url: "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?w=1920&q=90", type: "pan-right" },
  { url: "https://images.unsplash.com/photo-1526047932273-341f2a7631f9?w=1920&q=90", type: "zoom-out" },
  { url: "https://images.unsplash.com/photo-1516733968668-dbdce4c0611f?w=1920&q=90", type: "pan-left" },
  { url: "https://images.unsplash.com/photo-1505932794465-147d1f1b2c97?w=1920&q=90", type: "drift-up" },
  { url: "https://images.unsplash.com/photo-1550948390-6eb7fa773072?w=1920&q=90", type: "rotate-slow" },
  { url: "https://images.unsplash.com/photo-1494336021217-299002f69d32?w=1920&q=90", type: "blur-to-clear" },
  { url: "https://images.unsplash.com/photo-1519378733441-db78311a3e48?w=1920&q=90", type: "diagonal-zoom" },
  { url: "https://images.unsplash.com/photo-1533616688419-b7a585564566?w=1920&q=90", type: "depth-pan" },
  { url: "https://images.unsplash.com/photo-1518199266791-bd373292e949?w=1920&q=90", type: "soft-pulse" },
];

const poemsCollection = [
  {
    id: 1, title: "My First Heartbeat",
    lines: [
      { text: "Before I knew the world,", style: "text-white/90 font-medium italic" },
      { text: "I knew your heartbeat.", style: "text-white font-bold italic" },
      { text: "", style: "" },
      { text: "You didn't just give me life —", style: "text-white/80 font-medium" },
      { text: "you gave me yours.", style: "text-burgundy-300 font-display font-extrabold text-2xl sm:text-3xl drop-shadow-lg" },
      { text: "", style: "" },
      { text: "Every sacrifice — silent.", style: "text-cream-200 font-bold uppercase tracking-widest text-xs" },
      { text: "Every prayer — answered.", style: "text-cream-200 font-bold uppercase tracking-widest text-xs" },
      { text: "Every tear — for me.", style: "text-burgundy-400 font-bold uppercase tracking-widest text-xs" },
      { text: "Mama, you are my forever.", style: "text-white font-display font-extrabold text-3xl sm:text-5xl drop-shadow-2xl mt-6" },
    ],
  },
  {
    id: 2, title: "Unspoken Words",
    lines: [
      { text: "There are words I never said,", style: "text-white/90 font-medium italic" },
      { text: "heavy with love, light with regret.", style: "text-white font-bold italic" },
      { text: "", style: "" },
      { text: "How do you thank someone", style: "text-white/80 font-medium" },
      { text: "for the air in your lungs?", style: "text-burgundy-300 font-display font-extrabold text-2xl sm:text-3xl" },
      { text: "", style: "" },
      { text: "You wore exhaustion like jewelry,", style: "text-cream-200 font-bold italic" },
      { text: "called loneliness 'independence'", style: "text-white font-bold uppercase tracking-widest text-xs" },
      { text: "so I would never feel the weight.", style: "text-burgundy-400 font-bold uppercase tracking-widest text-xs" },
      { text: "And I love you more for it.", style: "text-white font-display font-extrabold text-3xl sm:text-5xl drop-shadow-2xl mt-6" },
    ],
  },
  // Add other poems here using the same style logic...
];

/**
 * Intelligent Letter-by-Letter Smooth Reveal
 */
const SmoothReveal = ({ text, className, delay = 0, stagger = 0.02, onComplete }) => {
  if (!text) return <div className="h-4 sm:h-6" />;
  
  return (
    <motion.p
      className={className}
      initial="hidden"
      animate="visible"
      onAnimationComplete={onComplete}
      variants={{
        visible: { transition: { delayChildren: delay, staggerChildren: stagger } }
      }}
    >
      {text.split("").map((char, i) => (
        <motion.span
          key={i}
          variants={{
            hidden: { opacity: 0, y: 10, filter: "blur(8px)" },
            visible: { opacity: 1, y: 0, filter: "blur(0px)" }
          }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="inline-block"
        >
          {char === " " ? "\u00A0" : char}
        </motion.span>
      ))}
    </motion.p>
  );
};

export default function PoemPage({ onNext }) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const randomStart = useMemo(() => Math.floor(Math.random() * poemsCollection.length), []);
  const [idx, setIdx] = useState(randomStart);
  const [viewed, setViewed] = useState([randomStart]);
  const [modal, setModal] = useState(false);
  const [history, setHistory] = useState(false);
  const [burst, setBurst] = useState(false);
  const [trans, setTrans] = useState(false);
  const [activeLine, setActiveLine] = useState(0);

  const poem = poemsCollection[idx];

  useEffect(() => {
    const slideTimer = setInterval(() => setCurrentSlide((p) => (p + 1) % SLIDES.length), 6000);
    return () => clearInterval(slideTimer);
  }, []);

  // Background Animation Variants
  const bgVariants = {
    "zoom-in": { initial: { scale: 1, opacity: 0 }, animate: { scale: 1.15, opacity: 0.5 } },
    "pan-right": { initial: { x: "-5%", scale: 1.1, opacity: 0 }, animate: { x: "5%", opacity: 0.5 } },
    "zoom-out": { initial: { scale: 1.2, opacity: 0 }, animate: { scale: 1, opacity: 0.5 } },
    "pan-left": { initial: { x: "5%", scale: 1.1, opacity: 0 }, animate: { x: "-5%", opacity: 0.5 } },
    "drift-up": { initial: { y: "5%", scale: 1.05, opacity: 0 }, animate: { y: "-5%", opacity: 0.5 } },
    "rotate-slow": { initial: { rotate: -2, scale: 1.2, opacity: 0 }, animate: { rotate: 2, opacity: 0.5 } },
    "blur-to-clear": { initial: { filter: "blur(20px)", scale: 1.1, opacity: 0 }, animate: { filter: "blur(0px)", opacity: 0.5 } },
    "diagonal-zoom": { initial: { x: "-3%", y: "-3%", scale: 1, opacity: 0 }, animate: { x: "3%", y: "3%", scale: 1.1, opacity: 0.5 } },
    "depth-pan": { initial: { scale: 1.3, x: "2%", opacity: 0 }, animate: { scale: 1.1, x: "-2%", opacity: 0.5 } },
    "soft-pulse": { initial: { scale: 1.05, opacity: 0 }, animate: { scale: [1.05, 1.1, 1.05], opacity: 0.5 } },
  };

  const nextPoem = () => {
    setModal(false); setTrans(true); setActiveLine(0);
    setTimeout(() => {
      const n = (idx + 1) % poemsCollection.length;
      setIdx(n);
      if (!viewed.includes(n)) setViewed((p) => [...p, n]);
      setTrans(false);
    }, 600);
  };

  return (
    <motion.section
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, filter: "blur(15px)" }}
      className="fixed inset-0 z-10 flex flex-col items-center justify-center bg-black overflow-hidden"
    >
      {/* Background slideshow engine */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            variants={bgVariants[SLIDES[currentSlide].type]}
            initial="initial" animate="animate" exit={{ opacity: 0 }}
            transition={{ duration: 6, ease: "linear" }}
            className="absolute inset-0"
          >
            <img src={SLIDES[currentSlide].url} alt="" className="w-full h-full object-cover grayscale-[20%]" />
          </motion.div>
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/40 to-black/90" />
      </div>

      <AnimatePresence>{burst && <HeartBurstOverlay />}</AnimatePresence>

      <div className="relative z-20 w-full max-w-4xl mx-auto px-6 flex flex-col items-center">
        <AnimatePresence mode="wait">
          {!trans && (
            <motion.div 
              key={poem.id}
              className="w-full text-center flex flex-col items-center"
            >
              {/* Poem Header */}
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-4 mb-8">
                <span className="h-px w-12 bg-white/20" />
                <p className="text-burgundy-400 font-bold uppercase tracking-[0.4em] text-xs">Poem {idx + 1} of {poemsCollection.length}</p>
                <span className="h-px w-12 bg-white/20" />
              </motion.div>

              <h2 className="text-white text-4xl sm:text-6xl font-display font-extrabold mb-12 drop-shadow-2xl italic">"{poem.title}"</h2>

              {/* Sequential Line Reveal Container */}
              <div className="space-y-4 sm:space-y-6 w-full overflow-y-auto max-h-[50vh] no-scrollbar py-4 px-2">
                {poem.lines.map((line, i) => (
                  <div key={i} className="min-h-[1.5em]">
                    {activeLine >= i && (
                      <SmoothReveal 
                        text={line.text} 
                        className={`text-lg sm:text-3xl leading-snug drop-shadow-lg ${line.style}`}
                        onComplete={() => i === activeLine && i < poem.lines.length - 1 && setActiveLine(i + 1)}
                        // When last line completes, show modal
                        {...(i === poem.lines.length - 1 ? { onComplete: () => setTimeout(() => setModal(true), 1200) } : {})}
                      />
                    )}
                  </div>
                ))}
              </div>

              {/* Bottom Actions */}
              {viewed.length > 1 && (
                <motion.button 
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                  onClick={() => setHistory(true)} 
                  className="mt-12 text-white/40 hover:text-white transition-all font-bold uppercase tracking-widest text-[10px] flex items-center gap-2"
                >
                  <BookIcon className="w-4 h-4" /> View Collection
                </motion.button>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Premium Modal */}
      <AnimatePresence>
        {modal && !burst && (
          <Modal 
            onAppreciate={() => { setModal(false); setBurst(true); setTimeout(() => onNext(), 2000); }} 
            onNextPoem={nextPoem} 
            idx={idx} total={poemsCollection.length} 
          />
        )}
      </AnimatePresence>

      {/* History Panel */}
      <AnimatePresence>
        {history && <History poems={poemsCollection} viewed={viewed} current={idx} onSelect={(i) => { setHistory(false); setModal(false); setTrans(true); setActiveLine(0); setTimeout(() => { setIdx(i); setTrans(false); }, 600); }} onClose={() => setHistory(false)} />}
      </AnimatePresence>
    </motion.section>
  );
}

function Modal({ onAppreciate, onNextPoem, idx, total }) {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="fixed inset-0 z-40 flex items-center justify-center p-6 bg-black/60 backdrop-blur-md">
      <motion.div initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} className="relative w-full max-w-sm bg-zinc-900/80 border border-white/20 backdrop-blur-2xl rounded-3xl p-8 text-center shadow-2xl">
        <HeartIcon className="w-12 h-12 text-burgundy-500 mx-auto mb-6 animate-pulse" />
        <h3 className="text-white text-2xl font-extrabold mb-4 drop-shadow-md">A Gift of Words</h3>
        <p className="text-cream-100/70 font-medium mb-10 leading-relaxed italic">"May these verses remind you of the love that grows deeper every single day."</p>
        <button onClick={onAppreciate} className="w-full bg-burgundy-600 hover:bg-burgundy-500 text-white font-extrabold py-4 rounded-2xl flex items-center justify-center gap-3 transition-all mb-4 shadow-xl shadow-burgundy-900/40"><HeartIcon className="w-5 h-5" /> Appreciate & Continue <ArrowRightIcon className="w-5 h-5" /></button>
        <button onClick={onNextPoem} className="w-full text-white/50 hover:text-white font-bold py-3 uppercase tracking-widest text-[10px] transition-colors">Read Another ({idx + 1}/{total})</button>
      </motion.div>
    </motion.div>
  );
}

function History({ poems, viewed, current, onSelect, onClose }) {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/90 backdrop-blur-xl" onClick={onClose}>
      <motion.div initial={{ x: 50, opacity: 0 }} animate={{ x: 0, opacity: 1 }} onClick={(e) => e.stopPropagation()} className="relative w-full max-w-md bg-zinc-900 border border-white/10 rounded-3xl overflow-hidden shadow-2xl">
        <div className="p-6 border-b border-white/10 flex justify-between items-center"><h4 className="text-white font-bold text-xl flex items-center gap-3"><BookIcon className="w-6 h-6 text-burgundy-400" /> Verses</h4><button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition"><CloseIcon className="w-5 h-5 text-white" /></button></div>
        <div className="p-4 overflow-y-auto space-y-3 bg-zinc-950/50 max-h-[60vh]">
          {poems.map((p, i) => {
            const active = i === current; const seen = viewed.includes(i);
            return (
              <button key={p.id} onClick={() => onSelect(i)} disabled={active} className={`w-full p-5 rounded-2xl border transition-all flex items-center gap-4 text-left ${active ? "bg-burgundy-900/40 border-burgundy-500" : seen ? "bg-white/5 border-white/10 hover:bg-white/10" : "opacity-30 border-transparent"}`}>
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${active ? "bg-burgundy-600 text-white" : "bg-white/10 text-white"}`}>{active ? <HeartIcon className="w-5 h-5"/> : seen ? <CheckIcon className="w-5 h-5"/> : i+1}</div>
                <div><h5 className="font-extrabold text-white">{p.title}</h5><p className="text-white/40 text-[10px] font-bold uppercase tracking-widest">{active ? "Reading Now" : "Review Verse"}</p></div>
              </button>
            );
          })}
        </div>
      </motion.div>
    </motion.div>
  );
}

function HeartBurstOverlay() {
  return (
    <motion.div className="fixed inset-0 z-50 pointer-events-none flex items-center justify-center">
      <motion.div initial={{ scale: 0, opacity: 0 }} animate={{ scale: 6, opacity: [0, 1, 0] }} transition={{ duration: 1.5 }} className="absolute w-32 h-32 bg-burgundy-600 rounded-full blur-3xl" />
      {Array.from({ length: 20 }).map((_, i) => (
        <motion.div key={i} initial={{ x: 0, y: 0, scale: 0 }} animate={{ x: Math.cos((i / 20) * Math.PI * 2) * 250, y: Math.sin((i / 20) * Math.PI * 2) * 250, scale: [0, 1.5, 0], opacity: [0, 1, 0] }} transition={{ duration: 1.5, delay: i * 0.02 }} className="absolute"><HeartIcon className="w-10 h-10 text-burgundy-400 drop-shadow-2xl" /></motion.div>
      ))}
      <motion.h1 initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="text-white text-5xl sm:text-7xl font-display font-extrabold drop-shadow-2xl tracking-tighter">Thank you</motion.h1>
    </motion.div>
  );
}