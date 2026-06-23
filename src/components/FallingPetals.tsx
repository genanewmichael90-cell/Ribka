import React, { useEffect, useRef } from "react";

interface Petal {
  x: number;
  y: number;
  size: number;
  speedY: number;
  speedX: number;
  rotation: number;
  rotationSpeed: number;
  color: string;
  type: "petal" | "sparkle" | "heart";
  opacity: number;
}

export default function FallingPetals() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Redraw on resize
    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    // Color definitions for a gorgeous romantic sky
    const colors = [
      "rgba(251, 207, 232, 0.6)", // Soft pink
      "rgba(244, 143, 177, 0.5)", // Rose pink
      "rgba(224, 242, 254, 0.4)", // Sky soft ice blue
      "rgba(254, 243, 199, 0.7)", // Dreamy gold
      "rgba(233, 213, 255, 0.5)", // Dreamy quiet lavender
    ];

    const particles: Petal[] = [];
    const isMobile = window.innerWidth < 768;
    const maxParticles = isMobile ? 22 : 65;

    // Helper to generate a random particle
    const createParticle = (isInit = false): Petal => {
      const typeRand = Math.random();
      let type: "petal" | "sparkle" | "heart" = "petal";
      let color = colors[Math.floor(Math.random() * colors.length)];

      if (typeRand > 0.8) {
        type = "sparkle";
        color = "rgba(253, 224, 71, 0.8)"; // Golden sparkle
      } else if (typeRand > 0.7) {
        type = "heart";
        color = Math.random() > 0.5 ? "rgba(251, 113, 133, 0.6)" : "rgba(244, 63, 94, 0.5)"; // Crimson/rose heart
      }

      return {
        x: Math.random() * width,
        y: isInit ? Math.random() * height : -20,
        size: type === "petal" ? Math.random() * 8 + 6 : Math.random() * 4 + 2,
        speedY: type === "petal" ? Math.random() * 0.8 + 0.4 : Math.random() * 0.5 + 0.3,
        speedX: Math.random() * 0.6 - 0.3,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() * 0.015 - 0.007) * (type === "petal" ? 1 : 0),
        color,
        type,
        opacity: Math.random() * 0.4 + 0.5,
      };
    };

    // Initialize particles
    for (let i = 0; i < maxParticles; i++) {
      particles.push(createParticle(true));
    }

    // Drawing functions
    const drawPetal = (ctx: CanvasRenderingContext2D, p: Petal) => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      ctx.beginPath();
      ctx.fillStyle = p.color;

      // Draw standard stylized curved rose leaf
      ctx.moveTo(0, 0);
      ctx.bezierCurveTo(p.size * 0.8, -p.size * 1.2, p.size * 1.5, p.size * 0.2, 0, p.size * 1.6);
      ctx.bezierCurveTo(-p.size * 1.5, p.size * 0.2, -p.size * 0.8, -p.size * 1.2, 0, 0);

      ctx.fill();
      ctx.restore();
    };

    const drawHeart = (ctx: CanvasRenderingContext2D, p: Petal) => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      ctx.beginPath();
      ctx.fillStyle = p.color;
      
      const s = p.size * 0.7;
      ctx.moveTo(0, s * 0.5);
      ctx.bezierCurveTo(s * 0.5, -s * 0.5, s * 1.5, s * 0.2, 0, s * 1.8);
      ctx.bezierCurveTo(-s * 1.5, s * 0.2, -s * 0.5, -s * 0.5, 0, s * 0.5);
      
      ctx.fill();
      ctx.restore();
    };

    const drawSparkle = (ctx: CanvasRenderingContext2D, p: Petal) => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.beginPath();
      ctx.fillStyle = p.color;
      
      // Draw 4-point star sparkle
      const s = p.size;
      ctx.moveTo(0, -s);
      ctx.lineTo(s * 0.2, -s * 0.2);
      ctx.lineTo(s, 0);
      ctx.lineTo(s * 0.2, s * 0.2);
      ctx.lineTo(0, s);
      ctx.lineTo(-s * 0.2, s * 0.2);
      ctx.lineTo(-s, 0);
      ctx.lineTo(-s * 0.2, -s * 0.2);
      ctx.closePath();
      
      ctx.shadowBlur = 10;
      ctx.shadowColor = "rgba(253, 224, 71, 0.8)";
      ctx.fill();
      ctx.restore();
    };

    // Main render loop
    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // Draw particle based on its type
        ctx.globalAlpha = p.opacity;
        if (p.type === "petal") {
          drawPetal(ctx, p);
        } else if (p.type === "heart") {
          drawHeart(ctx, p);
        } else {
          drawSparkle(ctx, p);
        }

        // Move particle
        p.y += p.speedY;
        p.x += p.speedX;
        p.rotation += p.rotationSpeed;

        // Add subtle waving effect
        p.x += Math.sin(p.y / 30) * 0.15;

        // Reset if offscreen
        if (p.y > height + 25 || p.x < -25 || p.x > width + 25) {
          particles[i] = createParticle(false);
        }
      }

      animationId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-10 block"
      style={{ mixBlendMode: "screen" }}
    />
  );
}
