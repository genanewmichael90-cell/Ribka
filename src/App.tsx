import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Heart, 
  Sparkles, 
  ChevronDown, 
  Mail, 
  Gift, 
  Smile, 
  Star, 
  Music,
  ArrowRight
} from "lucide-react";

// Import custom sub-modules
import AudioSynthesizer from "./components/AudioSynthesizer";
import FallingPetals from "./components/FallingPetals";
import CursorSparkles from "./components/CursorSparkles";
import BentoGallery from "./components/BentoGallery";
import ThingsIAdore from "./components/ThingsIAdore";
import SpecialLetter from "./components/SpecialLetter";
import SurpriseEnvelope from "./components/SurpriseEnvelope";

const LOADER_PHASES = [
  "Gathering pink stardust...",
  "Tuning warm acoustic chords...",
  "Arranging beautiful portraits of Ribka...",
  "Unfolding a handmade letter...",
  "Almost ready for you... ✨"
];

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [loaderText, setLoaderText] = useState(LOADER_PHASES[0]);
  const [isOpened, setIsOpened] = useState(false);
  const [customHeroImg, setCustomHeroImg] = useState<string | null>(null);
  const mainContentRef = useRef<HTMLDivElement | null>(null);

  // Auto-scroll helper to jump to memory content after opening
  const scrollToContent = () => {
    setIsOpened(true);
    setTimeout(() => {
      mainContentRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 150);
  };

  // Typewriter/phase cycles on the loading screen
  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      index++;
      if (index < LOADER_PHASES.length) {
        setLoaderText(LOADER_PHASES[index]);
      } else {
        clearInterval(interval);
        // Automatically finish loading in 3.4 seconds
        setTimeout(() => {
          setIsLoading(false);
        }, 300);
      }
    }, 800);

    return () => clearInterval(interval);
  }, []);

  // Standard high resolution hero background photo of Ribka
  const defaultHeroImg = "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=1200";
  const activeHeroImg = customHeroImg || defaultHeroImg;

  // Custom function allowing real-time upload of a specific photo of Ribka for the background
  const handleHeroUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setCustomHeroImg(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div 
      className="relative min-h-screen bg-[#fff8f6] text-rose-950 overflow-x-hidden selection:bg-rose-200/50 selection:text-rose-900"
      style={{ background: "radial-gradient(circle at center, #fffcfb 0%, #ffe4e6 100%)" }}
    >
      
      {/* Background magical components */}
      <FallingPetals />
      <CursorSparkles />
      <AudioSynthesizer />

      {/* 1. Love-Themed Loading Screen */}
      <AnimatePresence>
        {isLoading && (
          <motion.div
            key="loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#fff8f6]"
            style={{
              background: "radial-gradient(circle at center, #fffcfb 0%, #ffe4e6 100%)"
            }}
          >
            {/* Spinning background magic nodes */}
            <div className="absolute inset-x-0 bottom-0 top-0 pointer-events-none bg-[radial-gradient(ellipse_at_bottom,rgba(251,207,232,0.4),transparent_50%)]" />

            {/* Glowing Rose / Heart Icon element */}
            <motion.div
              animate={{
                scale: [1, 1.15, 1],
                rotate: [0, 6, -6, 0]
              }}
              transition={{
                repeat: Infinity,
                duration: 2.2,
                ease: "easeInOut"
              }}
              className="relative p-7 rounded-full bg-white/60 border border-rose-200 shadow-[0_0_40px_rgba(251,207,232,0.6)] mb-8 flex items-center justify-center"
            >
              <Heart className="h-10 w-10 text-rose-500 fill-rose-500" />
              <div className="absolute inset-0 border border-pink-400/30 rounded-full animate-ping" />
            </motion.div>

            {/* Typewritten status messages */}
            <motion.div
              key={loaderText}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="h-6 mb-6"
            >
              <p className="font-sans text-sm md:text-base font-medium tracking-wide text-rose-750">
                {loaderText}
              </p>
            </motion.div>

            {/* Ultra sleek charging indicator bar */}
            <div className="w-52 h-1 rounded-full bg-rose-200/40 overflow-hidden border border-rose-200/50 relative">
              <motion.div 
                className="h-full bg-gradient-to-r from-pink-400 via-amber-300 to-rose-400 rounded-full"
                initial={{ width: "3%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 3.2, ease: "linear" }}
              />
            </div>

            <span className="font-mono text-[9px] text-rose-500 tracking-widest uppercase mt-4">
              Especially Crafted Gift
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2. Hero Landing Page Section */}
      <section className="relative w-full min-h-screen flex flex-col justify-between overflow-hidden">
        
        {/* Parallax Blurred Portrait Hero Background with custom overlay */}
        <div 
          className="absolute inset-0 bg-cover bg-center transition-all duration-1000 scale-[1.02]"
          style={{ 
            backgroundImage: `url(${activeHeroImg})`,
            filter: "brightness(0.4) contrast(1.05) saturate(1.1) blur(4px)"
          }}
        />
        
        {/* Soft elegant vignette gradient overlay fading into the bright cream background at the bottom */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-[#fff8f6] z-0 pointer-events-none" />

        {/* Top Header Row */}
        <header className="relative w-full max-w-7xl mx-auto px-6 py-6 z-10 flex justify-between items-center bg-transparent">
          <div className="flex items-center gap-2">
            <Heart className="h-5 w-5 text-rose-400 fill-rose-500 animate-[pulse_1.5s_infinite]" />
            <span className="font-serif italic font-semibold text-white tracking-widest text-lg">
              For Ribka.
            </span>
          </div>
        </header>

        {/* Center Title and Buttons Container */}
        <div className="relative flex-grow flex flex-col items-center justify-center text-center px-4 md:px-8 max-w-4xl mx-auto z-10">
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.4, delay: 0.2 }}
            className="space-y-6"
          >
            {/* Glowing Sparkle Ring Mini Emblem */}
            <div className="inline-flex items-center justify-center gap-1.5 px-4 py-1.5 bg-rose-500/20 border border-rose-300/30 rounded-full mb-4 shadow-[0_0_15px_rgba(244,63,94,0.15)]">
              <Star className="h-3.5 w-3.5 text-amber-200 fill-amber-200 animate-spin-slow" />
              <span className="font-mono text-[10px] text-amber-200 font-bold tracking-widest uppercase">
                An Emotional Keepsake For You
              </span>
            </div>

            {/* Main emotional header */}
            <h1 className="font-serif text-3xl sm:text-4xl md:text-6xl text-white font-bold leading-tight tracking-tight drop-shadow-2xl">
              To <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-300 via-rose-200 to-amber-200 select-all font-serif">Ribka</span>, the girl who unknowingly became my favorite person. ❤️
            </h1>

            {/* Elegant emotional subheading */}
            <p className="font-serif italic font-normal text-neutral-100 text-base md:text-xl max-w-xl mx-auto tracking-wide drop-shadow-lg opacity-95">
              "Some people leave footprints in your life. You left a whole story."
            </p>

            {/* Glowing interactive trigger button */}
            <div className="pt-8">
              <motion.button
                onClick={scrollToContent}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.96 }}
                className="group relative inline-flex items-center gap-3 px-8 py-4 rounded-full bg-gradient-to-r from-rose-500 via-pink-500 to-rose-600 font-sans text-sm md:text-base font-semibold text-white tracking-widest uppercase cursor-pointer hover:shadow-[0_0_35px_rgba(244,63,94,0.65)] hover:border-pink-200/50 border border-transparent shadow-xl overflow-hidden transition-all duration-300"
              >
                {/* Light shimmer bar */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transform translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 ease-out" />
                
                Open My Heart 💌
                <ArrowRight className="h-4.5 w-4.5 text-white transform group-hover:translate-x-1.5 transition-transform" />
              </motion.button>
            </div>
          </motion.div>
        </div>

        {/* Down Arrow indicators styled for maximum visual elegance against the cream transition */}
        <div className="relative py-8 z-10 flex flex-col items-center justify-center bg-transparent pointer-events-none">
          <span className="font-mono text-[10px] text-rose-700/80 tracking-widest mb-1.5 uppercase opacity-90 font-bold">
            Scroll to begin
          </span>
          <ChevronDown className="h-5 w-5 text-rose-600 animate-bounce" />
        </div>

      </section>

      {/* 3. Main Revealed Tribute Sections */}
      <div 
        ref={mainContentRef}
        className={`transition-opacity duration-1000 ${
          isOpened ? "opacity-100" : "opacity-30"
        }`}
      >
        
        {/* Soft visual divider */}
        <div id="memory-gallery" className="h-px bg-gradient-to-r from-transparent via-rose-200/40 to-transparent" />

        {/* Memory Grid Bento Showcase */}
        <BentoGallery />

        {/* Things I Adore About You cards */}
        <div className="relative py-6">
          <div className="absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-rose-200/30 to-transparent pointer-events-none" />
          <ThingsIAdore />
        </div>

        {/* Elegant Handwriting Special Letter section */}
        <div className="relative py-6">
          <div className="absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-rose-200/30 to-transparent pointer-events-none" />
          <SpecialLetter />
        </div>

        {/* Interactive Openable Envelope block */}
        <div className="relative py-6">
          <div className="absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-rose-200/30 to-transparent pointer-events-none" />
          <SurpriseEnvelope />
        </div>

        {/* 4. Grand Finale Page */}
        <footer className="relative py-28 px-4 border-t border-rose-200/50 overflow-hidden flex flex-col items-center justify-center text-center">
          
          {/* Parallax Portrait Portrait of happiness overlay with bright romantic styling */}
          <div 
            className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=1200')] bg-cover bg-center opacity-15 brightness-125 saturate-125 blur-xs transition-opacity duration-1000"
            referrerPolicy="no-referrer"
          />

          {/* Core visual glow fading with bright tone */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#fff8f6]/80 via-[#fff8f6]/40 to-[#fff8f6] pointer-events-none" />

          {/* Floating stardust ring */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-rose-400/20 blur-3xl rounded-full" />

          <div className="relative max-w-3xl mx-auto space-y-8 z-10">
            {/* Final Heart icon symbol */}
            <motion.div 
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
              className="inline-flex p-4 rounded-full bg-rose-500/10 border border-rose-300/30 shadow-[0_0_20px_rgba(244,63,94,0.15)] bg-white/60"
            >
              <Heart className="h-8 w-8 text-rose-500 fill-rose-500" />
            </motion.div>

            {/* Core final message in deep gold-rose contrast */}
            <div className="space-y-6">
              <motion.h2 
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1 }}
                className="font-serif text-5xl md:text-7xl text-rose-950 font-extrabold tracking-tight leading-tight"
              >
                Can we try again?
              </motion.h2>
              <motion.p 
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, delay: 0.2 }}
                className="text-2xl md:text-4xl text-rose-700 font-serif italic font-bold leading-relaxed max-w-2xl mx-auto"
              >
                "I love you yesterday, today, tomorrow, and always. My feelings will never, ever fade for you."
              </motion.p>
              <motion.p 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, delay: 0.4 }}
                className="text-base md:text-lg text-rose-800/90 font-sans font-medium max-w-xl mx-auto leading-relaxed"
              >
                Please give us another beautiful beginning. Every second without you has made me realize how irreplaceable you are, and how much my world is complete only when you are in it. Let's write our happy ending together.
              </motion.p>
            </div>

            {/* Elegant creator signature */}
            <div className="pt-8">
              <p className="font-sans text-xs md:text-sm text-rose-900/80 font-bold tracking-widest uppercase">
                Made with all my heart, solely for my dearest Ribka. ❤️
              </p>
              <span className="font-mono text-[9px] text-rose-500/65 tracking-wider block mt-2">
                Created with Devotion. Always Yours.
              </span>
            </div>
          </div>
        </footer>

      </div>
    </div>
  );
}
