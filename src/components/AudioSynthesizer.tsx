import React, { useEffect, useRef, useState } from "react";
import { Music, Volume2, VolumeX, Heart, Sparkles } from "lucide-react";

// Web Audio API Ambient Romantic Synthesizer
export default function AudioSynthesizer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const intervalIdRef = useRef<number | null>(null);
  const activeOscillatorsRef = useRef<OscillatorNode[]>([]);
  const currentNoteIndexRef = useRef(0);

  // List of soft romantic notes to arpeggiate (ambient sine/triangle bell chime frequencies)
  const notes = [
    // Cmaj9
    261.63, // C4
    329.63, // E4
    392.00, // G4
    493.88, // B4
    587.33, // D5
    
    // Am9
    220.00, // A3
    261.63, // C4
    329.63, // E4
    392.00, // G4
    493.88, // B4

    // Fmaj9
    174.61, // F3
    261.63, // C4
    349.23, // F4
    440.00, // A4
    523.25, // C5

    // G9sus4 to G
    196.00, // G3
    293.66, // D4
    349.23, // F4
    440.00, // A4
    493.88, // B4
  ];

  const playChime = (freq: number) => {
    try {
      if (!audioCtxRef.current) return;
      const ctx = audioCtxRef.current;
      if (ctx.state === "closed") return;

      // Create custom nodes for a luxurious ambient "felt glass piano" sound
      const osc = ctx.createOscillator();
      const gainNode = ctx.createGain();
      const filter = ctx.createBiquadFilter();

      // Use a soft triangle wave for warm keys sound
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, ctx.currentTime);

      // Filter to cut out harsh highs and add warm resonance
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(800, ctx.currentTime);
      filter.Q.setValueAtTime(2, ctx.currentTime);

      // Warm envelope: soft attack, long luxurious release
      const now = ctx.currentTime;
      gainNode.gain.setValueAtTime(0.0001, now);
      // Soft attack
      gainNode.gain.linearRampToValueAtTime(0.12, now + 0.4);
      // Soft decay & long sustain, fading out gently over 5 seconds
      gainNode.gain.exponentialRampToValueAtTime(0.0001, now + 5.0);

      // Connect nodes
      osc.connect(filter);
      filter.connect(gainNode);
      gainNode.connect(ctx.destination);

      osc.start(now);
      // Stop and clean up osc after 5 seconds
      osc.stop(now + 5.0);

      activeOscillatorsRef.current.push(osc);
      // Clean ref
      setTimeout(() => {
        activeOscillatorsRef.current = activeOscillatorsRef.current.filter(o => o !== osc);
      }, 5500);
    } catch (e) {
      console.warn("Could not play synthesized chime under current frame permissions:", e);
    }
  };

  const startPlaying = () => {
    try {
      // Resume context if suspended
      if (!audioCtxRef.current) {
        const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
        if (AudioContextClass) {
          audioCtxRef.current = new AudioContextClass();
        } else {
          console.warn("Web Audio API is not supported in this environment.");
          return;
        }
      }
      
      if (audioCtxRef.current && audioCtxRef.current.state === "suspended") {
        audioCtxRef.current.resume().catch((err) => {
          console.warn("Could not resume AudioContext:", err);
        });
      }

      setIsPlaying(true);
      
      // Play first note immediately
      playNextChime();
      
      // Schedule arpeggio chimes: peaceful slow arpeggio every 1.5 seconds
      const intervalId = window.setInterval(() => {
        playNextChime();
      }, 1500);

      intervalIdRef.current = intervalId;
    } catch (e) {
      console.warn("Failed to initialize or resume Web Audio context in sandbox:", e);
      setIsPlaying(false);
    }
  };

  const playNextChime = () => {
    try {
      const idx = currentNoteIndexRef.current;
      const frequency = notes[idx];
      playChime(frequency);
      currentNoteIndexRef.current = (idx + 1) % notes.length;
    } catch (e) {
      console.warn("Error playing next chime:", e);
    }
  };

  const stopPlaying = () => {
    setIsPlaying(false);
    if (intervalIdRef.current) {
      clearInterval(intervalIdRef.current);
      intervalIdRef.current = null;
    }
    // Fade out/stop active oscillators safely
    activeOscillatorsRef.current.forEach((osc) => {
      try {
        osc.stop();
      } catch (e) {}
    });
    activeOscillatorsRef.current = [];
  };

  const togglePlayback = () => {
    if (isPlaying) {
      stopPlaying();
    } else {
      startPlaying();
    }
  };

  // Safe cleanup on unmount
  useEffect(() => {
    return () => {
      stopPlaying();
    };
  }, []);

  return (
    <div id="audio-synthesizer" className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {/* Mini Visualizer / Info Bar */}
      {isPlaying && (
        <div className="mb-2 mr-1 flex items-center gap-1.5 rounded-full bg-white/10 px-4 py-1.5 text-xs font-medium text-pink-100 backdrop-blur-md border border-white/20 shadow-lg animate-pulse">
          <Heart className="h-3 w-3 text-pink-400 fill-pink-400 animate-bounce" />
          <span className="font-sans text-[11px] tracking-wide text-neutral-200">Playing: "Heartbeat Harmony"</span>
          <div className="flex gap-0.5 items-end h-3 px-1">
            <span className="w-0.5 h-1.5 bg-pink-300 rounded-full animate-[pulse_0.8s_infinite]" />
            <span className="w-0.5 h-3 bg-pink-400 rounded-full animate-[pulse_1.2s_infinite_0.2s]" />
            <span className="w-0.5 h-2 bg-pink-200 rounded-full animate-[pulse_0.9s_infinite_0.4s]" />
          </div>
        </div>
      )}

      {/* Main Glassmorphic Button */}
      <button
        onClick={togglePlayback}
        className={`group relative flex items-center justify-center p-4 rounded-full transition-all duration-500 shadow-xl border overflow-hidden ${
          isPlaying
            ? "bg-rose-500/20 border-rose-300 text-rose-300 scale-105 shadow-rose-300/30"
            : "bg-white/10 border-white/20 text-neutral-300 hover:text-pink-300 hover:border-pink-300"
        }`}
        style={{
          boxShadow: isPlaying ? "0 0 25px rgba(244,63,94,0.4)" : "0 8px 32px 0 rgba(31, 38, 135, 0.15)",
          backdropFilter: "blur(12px)",
        }}
        title={isPlaying ? "Mute piano music" : "Play romantic ambient piano melody"}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-pink-500/5 to-amber-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        
        {/* Soft floating music notes that emerge when playing */}
        {isPlaying && (
          <>
            <span className="absolute text-[10px] text-pink-300 animate-[ping_2s_infinite] -top-1 left-2 opacity-70">🎶</span>
            <span className="absolute text-[9px] text-pink-400 animate-[bounce_1.5s_infinite_0.4s] -bottom-1 right-2 opacity-80">✨</span>
          </>
        )}

        {isPlaying ? (
          <Volume2 className="h-6 w-6 relative z-10 transition-transform group-hover:scale-110" />
        ) : (
          <VolumeX className="h-6 w-6 relative z-10 transition-transform group-hover:scale-110" />
        )}
      </button>
    </div>
  );
}
