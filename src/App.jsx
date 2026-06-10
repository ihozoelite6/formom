import { useState, useCallback, useEffect } from "react";
import { AnimatePresence } from "framer-motion";
import WelcomePage from "./steps/WelcomePage";
import PoemPage from "./steps/PoemPage";
import CountdownPage from "./steps/CountdownPage";
import WishingPage from "./steps/WishingPage";
import ParticlesBg from "./components/ParticlesBg";
import BGMusic from "./components/BGMusic";

export default function App() {
  const [step, setStep] = useState(0);
  const [musicReady, setMusicReady] = useState(false);

  const nextStep = useCallback(() => setStep((s) => s + 1), []);
  const handleCountdownEnd = useCallback(() => nextStep(), [nextStep]);

  // Auto-trigger music readiness on any interaction
  useEffect(() => {
    const trigger = () => setMusicReady(true);
    document.addEventListener("click", trigger, { once: true });
    document.addEventListener("touchstart", trigger, { once: true });
    document.addEventListener("keydown", trigger, { once: true });
    return () => {
      document.removeEventListener("click", trigger);
      document.removeEventListener("touchstart", trigger);
      document.removeEventListener("keydown", trigger);
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-gradient-main overflow-hidden">
      <ParticlesBg />
      <BGMusic ready={musicReady} />

      <AnimatePresence mode="wait">
        {step === 0 && <WelcomePage key="welcome" onNext={nextStep} />}
        {step === 1 && <PoemPage key="poem" onNext={nextStep} />}
        {step === 2 && <CountdownPage key="countdown" onNext={handleCountdownEnd} />}
        {step === 3 && <WishingPage key="wishing" />}
      </AnimatePresence>
    </div>
  );
}