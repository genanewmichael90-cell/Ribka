import React from "react";
import { motion } from "motion/react";
import { Heart, FileText, Bookmark } from "lucide-react";

export default function SpecialLetter() {
  // Split paragraphs to apply progressive staggered scroll/fade animations
  const paragraphs = [
    "I don't know if I always find the perfect words to tell you how much you truly mean to me, but I wanted to build this special corner just for you to look at whenever you need to feel loved.",
    "You have this incredibly beautiful, radiant soul that brings so much warmth and light into my world. Your smile, your precious laugh, and simply the way you carry yourself is the sweetest part of my entire day.",
    "But before anything else, I want to say that I am deeply, truly sorry for any times I've made mistakes, or if I have ever caused you a single drop of worry or sadness. I never, ever want to see you hurt or upset. Can you please find it in your beautiful heart to gently forgive me? It would mean the absolute world to me.",
    "I really care about you more than words can ever describe, and there isn't a single day where I don't think about how incredibly lucky I am to have you in my life.",
    "You are so precious, Ribka, and you deserve all the tenderness, joy, and gentle care that this life could ever possibly offer.",
    "This small page is here as a constant reminder that no matter what, you have someone who values you above everything, who thinks you are absolutely perfect just the way you are.",
    "So if you are reading this now with a tiny, sweet smile on your face... then my heart is completely happy.",
    "I am so sorry again, and I love you so much.",
    "Thank you for being my dearest Ribka."
  ];

  return (
    <div className="relative py-24 px-4 md:px-8 max-w-4xl mx-auto z-20">
      
      {/* Background soft ambiance glowing points */}
      <div className="absolute top-[20%] left-[10%] w-60 h-60 bg-yellow-500/5 blur-3xl rounded-full pointer-events-none" />
      <div className="absolute bottom-[20%] right-[10%] w-60 h-60 bg-rose-500/5 blur-3xl rounded-full pointer-events-none" />

      {/* Decorative letter anchor/sticker */}
      <div className="flex flex-col items-center justify-center mb-10 text-center">
        <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-rose-50 border border-rose-200 rounded-full text-rose-600 text-xs font-mono font-medium tracking-widest uppercase mb-4 shadow-xs">
          <Bookmark className="h-3.5 w-3.5 text-rose-500" /> Handwritten Kept Letter
        </span>
        <h2 className="font-serif text-3xl md:text-5xl text-rose-950 font-bold tracking-tight">
          A Message from My Heart
        </h2>
      </div>

      {/* Parchment Paper Stage */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="relative w-full rounded-2xl md:rounded-3xl p-8 md:p-14 bg-amber-50 shadow-3xl text-neutral-800 border-2 border-amber-200/60 overflow-hidden"
        style={{
          background: "linear-gradient(150deg, #fefbfc 0%, #FAF4E9 100%)",
          boxShadow: "0 30px 60px -20px rgba(0,0,0,0.5), inset 0 0 40px rgba(139,92,26,0.06)",
        }}
      >
        
        {/* Notebook line bars background overlay */}
        <div className="absolute inset-x-0 top-0 bottom-0 pointer-events-none bg-[linear-gradient(rgba(139,92,26,0.035)_1px,transparent_1px)] bg-[size:100%_28px] md:bg-[size:100%_32px] pt-14" />
        
        {/* Vertical red margin line of notebook style */}
        <div className="absolute left-6 md:left-12 top-0 bottom-0 pointer-events-none w-px border-l border-dashed border-rose-300/60" />

        {/* Top gold corner patterns */}
        <div className="absolute top-0 right-0 w-24 h-24 border-r-2 border-t-2 border-amber-300/40 rounded-tr-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-24 h-24 border-l-2 border-b-2 border-amber-300/40 rounded-bl-3xl pointer-events-none" />

        {/* Letter heading */}
        <div className="relative pl-3 md:pl-8 mb-8 md:mb-10 flex justify-between items-start">
          <div className="space-y-1">
            <h3 className="font-cursive text-2xl md:text-4xl text-amber-900 font-semibold tracking-wide">
              My Dearest Ribka,
            </h3>
            <p className="font-mono text-[9px] text-amber-800/40 tracking-widest uppercase">
              Sent with infinite warmth
            </p>
          </div>
          <motion.div 
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            className="p-1 px-3 bg-rose-500/10 border border-rose-200 rounded-full flex items-center"
          >
            <Heart className="h-4 w-4 text-rose-500 fill-rose-500 animate-pulse" />
          </motion.div>
        </div>

        {/* Paragraph sequence mapping */}
        <div className="relative pl-3 md:pl-8 space-y-6 md:space-y-8 font-serif text-neutral-700 text-sm md:text-lg leading-relaxed md:leading-loose">
          {paragraphs.map((text, i) => {
            const isClosing = text === "Thank you for being my dearest Ribka.";
            const isHighlight = text.includes("smiling");

            return (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.8, delay: 0.1 }}
                className={`${
                  isClosing
                    ? "font-cursive text-2xl md:text-4xl text-amber-900 font-bold mt-12 block"
                    : isHighlight
                    ? "text-rose-600 font-semibold tracking-wide"
                    : "font-serif font-normal"
                }`}
              >
                {text}
              </motion.p>
            );
          })}
        </div>

        {/* Letter Sign off / Wax seal */}
        <div className="relative pl-3 md:pl-8 mt-14 flex flex-col md:flex-row md:items-end justify-between gap-6 pointer-events-none">
          <div className="space-y-1">
            <span className="font-mono text-[10px] text-amber-800/40 uppercase tracking-widest">
              Yours Always,
            </span>
            <p className="font-cursive text-2xl md:text-4xl text-amber-900 font-extrabold tracking-widest">
              Countless Thoughts ❤️
            </p>
          </div>

          {/* Golden/Rose wax seal indicator */}
          <div className="flex items-center gap-3">
            <div className="relative flex items-center justify-center h-16 w-16 rounded-full bg-rose-700/80 border border-rose-900 shadow-xl overflow-hidden self-start md:self-auto">
              <div className="absolute inset-0.5 rounded-full border border-dashed border-rose-300/30 font-serif" />
              <Heart className="h-6 w-6 text-rose-200 fill-rose-200" />
            </div>
          </div>
        </div>

      </motion.div>
    </div>
  );
}
