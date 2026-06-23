import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Mail, Sparkles, Heart } from "lucide-react";

interface Confetti {
  id: number;
  x: number;
  y: number;
  rotation: number;
  scale: number;
  color: string;
}

export default function SurpriseEnvelope() {
  const [isOpen, setIsOpen] = useState(false);
  const [confettis, setConfettis] = useState<Confetti[]>([]);

  // Trigger burst of beautiful colorful floaters on wax seal click
  const handleOpen = () => {
    if (isOpen) return;
    setIsOpen(true);

    const colors = ["#f43f5e", "#ec4899", "#fbcfe8", "#fde047", "#a78bfa", "#ffffff"];
    const newList: Confetti[] = [];
    for (let i = 0; i < 40; i++) {
      newList.push({
        id: i,
        // Relative spawn around the seal center
        x: (Math.random() * 200 - 100),
        y: (Math.random() * -180 - 40),
        rotation: Math.random() * 360,
        scale: Math.random() * 0.6 + 0.4,
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    }
    setConfettis(newList);
  };

  return (
    <div className="relative flex flex-col items-center justify-center py-20 px-4 select-none">
      <div className="text-center mb-10">
        <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-rose-50 border border-rose-200 rounded-full text-rose-600 text-xs font-mono font-medium tracking-widest uppercase mb-3 shadow-xs">
          <Sparkles className="h-3.5 w-3.5 text-rose-500" /> A Hidden Gift
        </span>
        <h2 className="font-serif text-3xl md:text-4xl text-rose-950 font-bold tracking-tight">
          Ribka's Secret Envelope
        </h2>
        <p className="font-sans text-rose-800/80 text-sm mt-2 max-w-md mx-auto font-medium">
          Tap the golden heart wax seal to break the lock and release what's inside.
        </p>
      </div>

      {/* Main Envelope Stage */}
      <div className="relative w-full max-w-[420px] h-[280px] flex items-center justify-center">

        {/* Floating sparkles behind the envelope */}
        <div className="absolute inset-0 bg-radial-gradient from-pink-500/10 via-transparent to-transparent blur-xl pointer-events-none" />

        {/* The Envelope */}
        <div className={`absolute w-full h-[240px] bg-white/55 backdrop-blur-md rounded-[2.5rem] border border-white/80 shadow-2xl flex flex-col justify-between transition-all duration-500 ${isOpen ? "" : "overflow-hidden"}`}>
          
          {/* Subtle geometric glass lines inside */}
          <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.2),transparent)]" />

          {/* Triangles for the classic letter pocket design */}
          <div className="absolute bottom-0 left-0 right-0 h-[120px] bg-white/40 border-t border-rose-200/55" style={{ clipPath: "polygon(0 100%, 50% 0, 100% 100%)" }} />
          <div className="absolute top-0 bottom-0 left-0 w-[160px] bg-white/35 border-r border-rose-200/55" style={{ clipPath: "polygon(0 0, 100% 50%, 0 100%)" }} />
          <div className="absolute top-0 bottom-0 right-0 w-[160px] bg-white/35 border-l border-rose-200/55" style={{ clipPath: "polygon(100% 0, 0 50%, 100% 100%)" }} />

          {/* Envelope Header flap overlay when closed */}
          {!isOpen && (
            <motion.div 
              className="absolute top-0 left-0 right-0 h-[122px] bg-white/55 border-b border-rose-100 origin-top z-20"
              style={{ clipPath: "polygon(0 0, 100% 0, 50% 100%)" }}
              animate={{ rotateX: 0 }}
              whileHover={{ scaleY: 1.02 }}
            />
          )}

          {/* Envelope content when open */}
          <AnimatePresence>
            {isOpen && (
              <motion.div
                initial={{ y: 50, opacity: 0, scale: 0.9 }}
                animate={{ y: -110, opacity: 1, scale: 1.05 }}
                exit={{ y: 50, opacity: 0 }}
                transition={{ type: "spring", stiffness: 100, damping: 15, delay: 0.2 }}
                className="absolute left-4 right-4 bg-gradient-to-br from-cream-100 to-amber-50/90 rounded-3xl p-5 shadow-2xl z-20 border border-amber-200/50"
                style={{
                  background: "linear-gradient(135deg, #fdfbf7 0%, #f5f0e6 100%)",
                  boxShadow: "0 25px 50px rgba(244,63,94,0.16)",
                  minWidth: "280px"
                }}
              >
                {/* Floating Heart Icon inside card */}
                <div className="flex justify-between items-center mb-3">
                  <span className="font-mono text-[10px] text-amber-700/60 uppercase tracking-widest font-bold">Secret Scroll</span>
                  <Heart className="h-5 w-5 text-rose-500 fill-rose-500 animate-pulse" />
                </div>

                {/* Secret Poem */}
                <div className="text-center font-serif text-neutral-800 text-xs md:text-sm leading-relaxed space-y-2">
                  <p className="font-cursive text-rose-950 text-2xl font-bold">My Darling Ribka,</p>
                  <p className="text-[11px] font-serif italic text-rose-800 font-semibold">"Just in case you ever forget or doubt it, please hold these cozy truths close to your heart:"</p>
                  
                  <div className="py-2.5 px-4 bg-rose-50/70 rounded-2xl border border-rose-100 my-2 text-rose-950 space-y-1 text-left text-[11px] md:text-xs">
                    <p className="font-sans font-bold text-rose-600 tracking-wide">✨ You are incredibly loved & deeply cared for, always and forever.</p>
                    <p className="font-sans font-bold text-pink-600 tracking-wide">✨ Your sweet smile is the brightest, most beautiful thing in my entire world.</p>
                    <p className="font-sans font-bold text-violet-600 tracking-wide">✨ You bring so much tender sweetness and soft light into my thoughts.</p>
                    <p className="font-sans font-bold text-amber-600 tracking-wide">✨ I love you yesterday, today, tomorrow, and forever, no matter what.</p>
                  </div>

                  <p className="font-sans text-[11px] md:text-xs text-rose-950 leading-relaxed font-semibold px-1">
                    First and most of all, I am so deeply sorry if I have ever made you feel anything less than perfect, or if I ever hurt your sweet feelings. Please forgive me, my darling. I want nothing more than to make you feel safe, precious, and cherished every single second of your life. ❤️
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Envelope Wax Seal - Tap to Open */}
          {!isOpen && (
            <button
              onClick={handleOpen}
              className="absolute left-[calc(50%-28px)] top-[calc(50%-18px)] z-30 group h-14 w-14 rounded-full bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-600 border-2 border-amber-200 flex items-center justify-center cursor-pointer hover:scale-110 active:scale-95 shadow-[0_0_20px_rgba(245,158,11,0.6)] hover:shadow-[0_0_30px_rgba(252,211,77,0.9)] transition-all duration-300"
            >
              <div className="absolute inset-0.5 rounded-full border border-dashed border-white/40 animate-[spin_10s_linear_infinite]" />
              <Heart className="h-6 w-6 text-white fill-white group-hover:scale-110 transition-transform duration-300" />
            </button>
          )}

        </div>

        {/* Bursting Confetti Hearts and Sparkles */}
        {confettis.map((c) => (
          <motion.div
            key={c.id}
            initial={{ x: 0, y: 0, opacity: 1, scale: 0, rotate: 0 }}
            animate={{
              x: c.x,
              y: c.y,
              opacity: [1, 1, 0],
              scale: c.scale,
              rotate: c.rotation,
            }}
            transition={{
              type: "spring",
              damping: 15,
              stiffness: 45,
              duration: 2.2,
            }}
            className="absolute pointer-events-none z-40 text-lg"
            style={{
              color: c.color,
              textShadow: "0 0 8px rgba(255,255,255,0.4)"
            }}
          >
            {c.id % 3 === 0 ? "🌸" : c.id % 3 === 1 ? "✨" : "❤️"}
          </motion.div>
        ))}

      </div>

      {isOpen && (
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onClick={() => setIsOpen(false)}
          className="mt-6 px-4 py-1.5 rounded-full bg-white/70 hover:bg-white/95 text-xs text-rose-900 border border-rose-200 transition-all font-sans cursor-pointer hover:shadow-sm"
        >
          Wrap Card Again
        </motion.button>
      )}
    </div>
  );
}
