import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HeartIcon, SparklesIcon, CrownIcon, InfinityIcon, StarIcon, DoveIcon, FlowerIcon, GiftIcon, CelebrationIcon } from "../components/SVGIcons";
import Confetti from "../components/Confetti";
import ThankYouSound from "../components/ThankYouSound";

const cards = [
  { id: 1, img: "https://images.unsplash.com/photo-1516733968668-dbdce4c0611f?w=800&q=90", title: "Your Warmth", text: "Like the sun that never sets, your love wraps around me endlessly.", icon: HeartIcon },
  { id: 2, img: "https://images.unsplash.com/photo-1509099836639-18ba1795216d?w=800&q=90", title: "Your Strength", text: "You carried the weight of the world and still held me gently.", icon: CrownIcon },
  { id: 3, img: "https://images.unsplash.com/photo-1491013516836-7db643ee125a?w=800&q=90", title: "Your Grace", text: "In every gesture, every word — the meaning of grace.", icon: DoveIcon },
  { id: 4, img: "https://images.unsplash.com/photo-1557862921-37829c790f19?w=800&q=90", title: "Your Sacrifice", text: "You gave me everything, asking nothing in return.", icon: InfinityIcon },
  { id: 5, img: "https://images.unsplash.com/photo-1505932794465-147d1f1b2c97?w=800&q=90", title: "Your Light", text: "Even in darkness, you were the light guiding me home.", icon: StarIcon },
  { id: 6, img: "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?w=800&q=90", title: "Your Love", text: "A love so deep, it transcends time and every boundary.", icon: FlowerIcon },
];

// --- Main Layout Component ---
export default function WishingPage() {
  const [phase, setPhase] = useState("hero");
  const [roamIdx, setRoamIdx] = useState(0);
  const [activeCard, setActiveCard] = useState(0);
  const [playSound, setPlaySound] = useState(false);

  useEffect(() => { 
    setPlaySound(true); 
    const t = setTimeout(() => setPhase("roaming"), 8000); 
    return () => clearTimeout(t); 
  }, []);

  useEffect(() => {
    if (phase !== "roaming") return;
    if (roamIdx >= cards.length) { setTimeout(() => setPhase("gallery"), 600); return; }
    const t = setTimeout(() => setRoamIdx((i) => i + 1), 4000);
    return () => clearTimeout(t);
  }, [phase, roamIdx]);

  return (
    <div className="min-h-screen w-full relative overflow-hidden bg-black font-sans text-cream-100">
      {/* Cinematic Background Layer */}
      <div className="fixed inset-0 z-0">
        <motion.div 
          initial={{ scale: 1.1 }} 
          animate={{ scale: 1 }} 
          transition={{ duration: 20, repeat: Infinity, repeatType: "reverse" }}
          className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1490750967868-88aa4486c946?q=80&w=2070')] bg-cover bg-center opacity-40 grayscale-[20%]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-burgundy-950/40 to-black/90" />
      </div>

      <ThankYouSound play={playSound} />

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="relative z-10 min-h-screen flex flex-col">
        <AnimatePresence mode="wait">
          {phase === "hero" && <HeroPhase key="h" />}
          {phase === "roaming" && <RoamingPhase key="r" cardIndex={roamIdx} />}
          {phase === "gallery" && <GalleryPhase key="g" activeCard={activeCard} setActiveCard={setActiveCard} />}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}

// --- Phase 1: Hero ---
function HeroPhase() {
  return (
    <motion.section 
      exit={{ opacity: 0, y: -20, filter: "blur(10px)" }}
      className="flex-1 flex flex-col items-center justify-center px-6 text-center"
    >
      <Confetti count={40} duration={8} /> {/* Reduced count for elegance */}
      
      <motion.div 
        initial={{ opacity: 0, y: 30 }} 
        animate={{ opacity: 1, y: 0 }} 
        transition={{ duration: 1 }}
        className="max-w-4xl"
      >
        <span className="inline-block text-burgundy-400 font-bold tracking-[0.5em] uppercase text-xs mb-6">
          A Tribute to Grace
        </span>
        
        <h1 className="font-display font-extrabold text-5xl sm:text-7xl md:text-8xl lg:text-9xl mb-8 leading-tight tracking-tighter text-white drop-shadow-2xl">
          Happy <br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-burgundy-300 via-cream-200 to-burgundy-400">
            Mother's Day
          </span>
        </h1>

        <div className="flex items-center justify-center gap-6 mb-10">
            <div className="h-[2px] w-12 bg-burgundy-600/50" />
            <HeartIcon className="w-8 h-8 text-burgundy-500 animate-pulse" />
            <div className="h-[2px] w-12 bg-burgundy-600/50" />
        </div>

        <p className="font-medium text-lg sm:text-xl md:text-2xl text-cream-200/80 max-w-2xl mx-auto leading-relaxed italic">
          "For all the times I forgot to say thank you, and for all the things you do that go unnoticed—today is for you."
        </p>

        <motion.div 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }} 
          transition={{ delay: 2 }}
          className="mt-12 text-burgundy-300 font-bold tracking-widest uppercase text-sm"
        >
          From Elite Pro
        </motion.div>
      </motion.div>
    </motion.section>
  );
}

// --- Phase 2: Roaming ---
function RoamingPhase({ cardIndex }) {
  return (
    <motion.section 
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="flex-1 flex items-center justify-center p-6"
    >
      <AnimatePresence mode="wait">
        {cardIndex < cards.length && (
          <motion.div 
            key={cards[cardIndex].id}
            initial={{ opacity: 0, scale: 0.9, x: 20 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            exit={{ opacity: 0, scale: 1.1, x: -20 }}
            transition={{ duration: 0.8, ease: "circOut" }}
            className="w-full max-w-lg bg-dark-900/60 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden shadow-2xl"
          >
            <div className="h-64 sm:h-80 overflow-hidden relative">
              <img src={cards[cardIndex].img} className="w-full h-full object-cover" alt="" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
              <div className="absolute top-6 left-6 bg-white/10 backdrop-blur-md p-3 rounded-full">
                 {cards[cardIndex].icon({ className: "w-6 h-6 text-white" })}
              </div>
            </div>
            <div className="p-8 sm:p-10">
              <h2 className="text-3xl font-bold mb-4 text-white">{cards[cardIndex].title}</h2>
              <p className="text-cream-100/70 text-lg leading-relaxed font-medium leading-relaxed">
                {cards[cardIndex].text}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
}

// --- Phase 3: Gallery (Final) ---
function GalleryPhase({ activeCard, setActiveCard }) {
  const scrollRef = useRef(null);

  const scrollToCard = (idx) => {
    setActiveCard(idx);
    if (scrollRef.current?.children[idx]) {
      const c = scrollRef.current, ch = c.children[idx];
      c.scrollTo({ left: ch.offsetLeft - c.offsetWidth / 2 + ch.offsetWidth / 2, behavior: "smooth" });
    }
  };

  return (
    <motion.section 
      initial={{ opacity: 0 }} animate={{ opacity: 1 }}
      className="flex-1 flex flex-col py-10 sm:py-20"
    >
      <div className="text-center px-6 mb-10">
        <h2 className="text-4xl sm:text-5xl font-extrabold text-white mb-4">Forever Memories</h2>
        <div className="h-1 w-20 bg-burgundy-500 mx-auto rounded-full" />
      </div>

      <div className="flex-1 flex items-center">
        <div 
          ref={scrollRef} 
          className="flex gap-6 px-10 overflow-x-auto pb-10 w-full no-scrollbar snap-x snap-center"
          style={{ scrollbarWidth: "none" }}
        >
          {cards.map((card, i) => (
            <motion.div 
              key={card.id}
              onClick={() => scrollToCard(i)}
              className={`flex-shrink-0 cursor-pointer transition-all duration-500 snap-center
                ${i === activeCard ? "w-[80vw] sm:w-[400px] scale-100" : "w-[60vw] sm:w-[300px] scale-90 opacity-40 blur-[1px]"}`}
            >
              <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl overflow-hidden shadow-2xl h-full">
                <div className="h-48 sm:h-64 overflow-hidden relative">
                   <img src={card.img} className="w-full h-full object-cover" alt={card.title} />
                   <div className="absolute inset-0 bg-black/20" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-white mb-2">{card.title}</h3>
                  {i === activeCard && (
                    <p className="text-cream-100/60 font-medium leading-relaxed text-sm sm:text-base">
                      {card.text}
                    </p>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="mt-12 text-center px-6">
        <div className="max-w-2xl mx-auto bg-white/5 backdrop-blur-md border border-white/10 p-8 rounded-3xl">
          <p className="text-xl sm:text-2xl font-bold italic text-cream-100 mb-4 leading-relaxed">
            "Every beat of my heart carries your name, Mama."
          </p>
          <div className="text-burgundy-400 font-extrabold tracking-widest uppercase text-sm mb-2">
            Always & Forever
          </div>
          <div className="text-white text-2xl font-display font-light">Elite Pro</div>
        </div>
        
        <p className="mt-10 text-white/20 text-[10px] tracking-[0.5em] uppercase font-bold">
          {new Date().getFullYear()} &bull; Crafted with Eternal Love
        </p>
      </div>
    </motion.section>
  );
}