import { motion } from "framer-motion";

const images = {
  welcome:
    "https://images.unsplash.com/photo-1490750967868-88aa4f44baee?w=1920&q=80",
  poem:
    "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?w=1920&q=80",
};

const animations = {
  welcome: {
    initial: { scale: 1.15, opacity: 0 },
    animate: { scale: 1, opacity: 1 },
    transition: { duration: 3, ease: "easeOut" },
    motionProps: {
      animate: { scale: [1, 1.05, 1] },
      transition: { duration: 25, repeat: Infinity, ease: "easeInOut" },
    },
  },
  poem: {
    initial: { x: "5%", opacity: 0 },
    animate: { x: "0%", opacity: 1 },
    transition: { duration: 2.5, ease: "easeOut" },
    motionProps: {
      animate: { x: ["0%", "-2%", "0%", "1%", "0%"] },
      transition: { duration: 30, repeat: Infinity, ease: "easeInOut" },
    },
  },
};

export default function BgImage({ type = "welcome" }) {
  const config = animations[type];
  const src = images[type];

  return (
    <div className="absolute inset-0 overflow-hidden">
      <motion.div
        initial={config.initial}
        animate={config.animate}
        transition={config.transition}
        className="absolute inset-0"
      >
        <motion.img
          src={src}
          alt=""
          className="w-full h-full object-cover select-none pointer-events-none"
          {...config.motionProps}
          loading="eager"
        />
      </motion.div>

      {/* Overlay layers */}
      <div className="absolute inset-0 bg-dark-950/75" />
      <div className="absolute inset-0 bg-gradient-to-t from-dark-950 via-dark-950/40 to-dark-950/70" />
      <div className="absolute inset-0 bg-gradient-to-r from-dark-950/50 via-transparent to-dark-950/50" />

      {/* Vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 40%, rgba(8,9,11,0.6) 100%)",
        }}
      />
    </div>
  );
}