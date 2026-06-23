import React from "react";
import { motion } from "motion/react";
import { Heart } from "lucide-react";

interface GalleryItem {
  id: string;
  defaultUrl: string;
  userUrl?: string; // If user uploads their own photo of Ribka
  caption: string;
  icon: string;
  aspect: string; // Tailwind class
}

const initialItems: GalleryItem[] = [
  {
    id: "g1",
    defaultUrl: "https://www.image2url.com/r2/default/images/1782215275361-f790b6ad-54bd-44ca-a225-d1c3dad7b116.jpg",
    caption: "🌷 Your beautiful smile is my absolute favorite view in the entire universe. It has this soft, magical power that completely lights up my life and melts away all my worries.",
    icon: "🌷",
    aspect: "h-[320px] sm:h-[340px] md:h-[460px]"
  },
  {
    id: "g2",
    defaultUrl: "https://www.image2url.com/r2/default/images/1782216468796-c469fdee-c291-42cb-b8d4-0936d9e6313c.jpg",
    caption: "✨ You are breathtakingly precious, Ribka. Every single light and angle just reveals how pure, lovely, and adorable you are. My eyes can never get tired of looking at you.",
    icon: "✨",
    aspect: "h-[320px] sm:h-[340px] md:h-[460px]"
  },
  {
    id: "g3",
    defaultUrl: "https://www.image2url.com/r2/default/images/1782216574161-f4f1ab42-9eba-4ef0-a67e-955faf348d5d.jpg",
    caption: "🌸 The sweetest girl with the most comforting presence. Holding your pictures like a treasure, because every memory of you brings the warmest peace into my heart.",
    icon: "🌸",
    aspect: "h-[320px] sm:h-[340px] md:h-[460px]"
  }
];

export default function BentoGallery() {
  return (
    <div className="relative py-20 px-4 md:px-8 max-w-7xl mx-auto z-20">
      
      {/* Sector Header */}
      <div className="text-center mb-16">
        <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-rose-50 border border-rose-200 rounded-full text-rose-600 text-xs font-mono font-medium tracking-widest uppercase mb-3 shadow-xs">
          <Heart className="h-3.5 w-3.5 text-rose-500 fill-rose-500" /> Beautiful Moments
        </span>
        <h2 className="font-serif text-3xl md:text-5xl text-rose-950 font-bold tracking-tight">
          Ribka's Memory Gallery
        </h2>
        <p className="font-sans text-rose-800/80 text-sm md:text-base mt-3 max-w-2xl mx-auto leading-relaxed font-medium">
          A dedicated space holding your beautiful face and gentle eyes. You look absolutely stunning in every single shot.
        </p>
      </div>

      {/* Bento Grid layout */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {initialItems.map((item) => {
          return (
            <motion.div
              key={item.id}
              className={`relative rounded-[2.5rem] overflow-hidden group shadow-xl border border-white/80 bg-white/40 backdrop-blur-md ${item.aspect}`}
              whileHover={{ y: -6 }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
            >
              {/* Image element with required referrer policy */}
              <img
                src={item.defaultUrl}
                alt={`Ribka - ${item.caption}`}
                className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-110"
                referrerPolicy="no-referrer"
              />

              {/* Glass Soft Focus Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-rose-950/80 via-black/20 to-black/10 opacity-65 group-hover:opacity-80 transition-opacity duration-300 pointer-events-none" />

              {/* Glowing Warm Ring Effect on hover */}
              <div className="absolute inset-0 border border-transparent group-hover:border-rose-300/40 rounded-[2.5rem] transition-all duration-500 pointer-events-none" />

              {/* Floating Captain Block */}
              <div className="absolute bottom-0 left-0 right-0 p-5 z-20 flex flex-col justify-end pointer-events-none">
                <div className="flex items-center gap-1.5 mb-1.5">
                  <span className="px-2 py-0.5 rounded-full bg-white/20 text-[10px] font-mono text-pink-100 tracking-wider font-semibold border border-white/25 backdrop-blur-sm">
                    {item.id.toUpperCase()}
                  </span>
                </div>
                
                {/* Captured Message text */}
                <h3 className="font-serif text-sm md:text-base text-white font-medium tracking-wide leading-snug drop-shadow-md group-hover:text-pink-100 transition-colors">
                  {item.caption}
                </h3>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Floating Sparkles decorative element */}
      <div className="absolute top-1/4 right-[8%] text-3xl animate-pulse pointer-events-none opacity-30 select-none">✨</div>
      <div className="absolute bottom-1/3 left-[5%] text-2xl animate-bounce duration-1000 pointer-events-none opacity-30 select-none">💖</div>
    </div>
  );
}
