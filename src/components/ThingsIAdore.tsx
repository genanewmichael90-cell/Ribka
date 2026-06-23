import React from "react";
import { motion } from "motion/react";
import { Smile, Sparkles, Heart, Sun, Brain, HeartHandshake } from "lucide-react";

interface AdoreQuality {
  id: string;
  emoji: string;
  title: string;
  desc: string;
  icon: React.ReactNode;
  bgGlow: string;
}

const qualities: AdoreQuality[] = [
  {
    id: "q1",
    emoji: "💖",
    title: "How Safe You Make Me Feel",
    desc: "There is this gentle, beautiful safety in the way you talk to me and the way you listen. Every time I hear from you, all my fears and guards just melt away. You make me feel completely at home, safe from the rest of the world.",
    icon: <Smile className="h-6 w-6 text-pink-500" />,
    bgGlow: "group-hover:shadow-pink-300/30 group-hover:border-pink-300/40"
  },
  {
    id: "q2",
    emoji: "✨",
    title: "The Magic in Your Voice and Laugh",
    desc: "When you call or speak, or when you let out that sweet little giggle, my day instantly resets. I love hearing you tell me about even the smallest details of your day; it's the most comforting sound in my entire universe.",
    icon: <Sparkles className="h-6 w-6 text-amber-500" />,
    bgGlow: "group-hover:shadow-amber-200/30 group-hover:border-amber-200/40"
  },
  {
    id: "q3",
    emoji: "🤍",
    title: "The Purity of Your Loving Soul",
    desc: "You care so deeply about other people, and it shows in everything you do. Your kindness isn't just something you try to have—it is exactly who you are, down to your very core. Your heart is so incredibly beautiful and rare.",
    icon: <HeartHandshake className="h-6 w-6 text-rose-500" />,
    bgGlow: "group-hover:shadow-rose-200/30 group-hover:border-rose-200/40"
  },
  {
    id: "q4",
    emoji: "🌸",
    title: "How Easily I am Endeared by You",
    desc: "You don't even have to try. The way you get excited about little things, your cozy expressions, and even your small adorable habits make me smile to myself. You are just so incredibly and naturally darling to me.",
    icon: <Heart className="h-6 w-6 text-rose-500" />,
    bgGlow: "group-hover:shadow-rose-300/30 group-hover:border-rose-300/40"
  },
  {
    id: "q5",
    emoji: "💫",
    title: "How Effortlessly You Quiet My Mind",
    desc: "When my mind is racing or my day has been heavy, just a single text or word from you places everything back into perspective. You bring me an effortless sense of calm and relief that no one else in this world can ever replicate.",
    icon: <Sun className="h-6 w-6 text-yellow-500" />,
    bgGlow: "group-hover:shadow-yellow-200/30 group-hover:border-yellow-200/40"
  },
  {
    id: "q6",
    emoji: "🦋",
    title: "I Love Every Single Part of You, Ribka",
    desc: "I love your goofy moments, your quiet thinking ones, your sleepy raw messages, and even those times when we have to talk through things. My feelings have grown so deep, and my heart is completely set on you.",
    icon: <Brain className="h-6 w-6 text-violet-500" />,
    bgGlow: "group-hover:shadow-violet-300/30 group-hover:border-violet-300/40"
  }
];

export default function ThingsIAdore() {
  return (
    <div className="relative py-20 px-4 md:px-8 max-w-6xl mx-auto z-20">
      
      {/* section caption */}
      <div className="text-center mb-16">
        <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-rose-50 border border-rose-200 rounded-full text-rose-600 text-xs font-mono font-medium tracking-widest uppercase mb-3 shadow-xs">
          ✨ Sincerely Devoted
        </span>
        <h2 className="font-serif text-3xl md:text-5xl text-rose-950 font-bold tracking-tight">
          What I Really Love About You
        </h2>
        <p className="font-sans text-rose-800/80 text-sm md:text-base mt-2 max-w-xl mx-auto">
          Every sweet little trait and adorable trace of you that resides deep on my mind.
        </p>
      </div>

      {/* Grid of qualities */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {qualities.map((q) => (
          <motion.div
            key={q.id}
            className={`relative rounded-[2.5rem] p-7 bg-white/40 backdrop-blur-md border border-white/75 group overflow-hidden transition-all duration-500 hover:bg-white/65 shadow-md ${q.bgGlow}`}
            whileHover={{ y: -8, scale: 1.02 }}
            style={{
              boxShadow: "0 10px 30px rgba(244,63,94,0.05)"
            }}
          >
            {/* Soft pink bottom gradient radial glow */}
            <div className="absolute -bottom-10 -right-10 w-24 h-24 rounded-full bg-pink-500/10 blur-2xl group-hover:bg-pink-500/15 transition-all pointer-events-none" />

            {/* Glowing sparkle line */}
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-rose-300/40 to-transparent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-700" />

            {/* Quality Header icon + emoji tag */}
            <div className="flex items-center justify-between mb-5">
              <div className="p-3 rounded-2xl bg-rose-50 border border-rose-100 text-rose-500 group-hover:bg-rose-100 group-hover:text-rose-600 transition-all transform group-hover:rotate-6 duration-300">
                {q.icon}
              </div>
              <span className="text-2xl filter drop-shadow-sm group-hover:scale-125 transition-transform duration-300">
                {q.emoji}
              </span>
            </div>

            {/* Quality Title */}
            <h3 className="font-serif text-lg md:text-xl text-rose-950 font-bold tracking-wide mb-2.5 transition-colors group-hover:text-rose-700">
              {q.title}
            </h3>

            {/* Quality Description */}
            <p className="font-sans text-xs md:text-sm text-rose-900/80 leading-relaxed font-normal">
              {q.desc}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
