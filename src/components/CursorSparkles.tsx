import React, { useEffect, useRef } from "react";

interface SparkleItem {
  x: number;
  y: number;
  size: number;
  color: string;
  alpha: number;
  speedX: number;
  speedY: number;
  life: number;
  maxLife: number;
  isHeart: boolean;
}

export default function CursorSparkles() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mouseRef = useRef({ x: -100, y: -100, lastX: -100, lastY: -100, moved: false });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    const sparkles: SparkleItem[] = [];

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.lastX = mouseRef.current.x;
      mouseRef.current.lastY = mouseRef.current.y;
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
      mouseRef.current.moved = true;

      // Spawn a cluster of sparkles on move
      const dist = Math.hypot(
        mouseRef.current.x - mouseRef.current.lastX,
        mouseRef.current.y - mouseRef.current.lastY
      );

      // Only spawn if moved enough to prevent overwhelming resources
      if (dist > 3) {
        const count = Math.min(Math.floor(dist / 4) + 1, 4);
        for (let i = 0; i < count; i++) {
          const isHeart = Math.random() > 0.85;
          const randomColor = isHeart
            ? `rgba(244, 63, 94, ${Math.random() * 0.3 + 0.7})` // Pink-rose theme
            : Math.random() > 0.5
            ? `rgba(253, 224, 71, ${Math.random() * 0.3 + 0.7})` // Vibrant gold sparkle
            : `rgba(255, 255, 255, ${Math.random() * 0.4 + 0.6})`; // Pure white sparkle

          sparkles.push({
            x: mouseRef.current.x + (Math.random() * 12 - 6),
            y: mouseRef.current.y + (Math.random() * 12 - 6),
            size: isHeart ? Math.random() * 5 + 4 : Math.random() * 3 + 2,
            color: randomColor,
            alpha: 1.0,
            speedX: Math.random() * 1.6 - 0.8,
            speedY: Math.random() * 1.6 - 1.2, // Drifts slightly up
            life: 0,
            maxLife: Math.random() * 25 + 20,
            isHeart,
          });
        }
      }
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length === 0) return;
      const touch = e.touches[0];
      
      const lastX = mouseRef.current.x;
      const lastY = mouseRef.current.y;
      const currentX = touch.clientX;
      const currentY = touch.clientY;

      mouseRef.current.lastX = lastX;
      mouseRef.current.lastY = lastY;
      mouseRef.current.x = currentX;
      mouseRef.current.y = currentY;
      mouseRef.current.moved = true;

      // Spawn sparkles only if touch has moved a minimum distance to prevent performance hit on smartphones
      const dist = Math.hypot(currentX - lastX, currentY - lastY);
      if (dist > 8) {
        const count = Math.min(Math.floor(dist / 8) + 1, 2);
        for (let i = 0; i < count; i++) {
          const isHeart = Math.random() > 0.85;
          const randomColor = isHeart
            ? `rgba(244, 63, 94, ${Math.random() * 0.3 + 0.7})`
            : `rgba(253, 224, 71, ${Math.random() * 0.3 + 0.7})`;

          sparkles.push({
            x: currentX + (Math.random() * 10 - 5),
            y: currentY + (Math.random() * 10 - 5),
            size: isHeart ? Math.random() * 5 + 3 : Math.random() * 3 + 1.5,
            color: randomColor,
            alpha: 1.0,
            speedX: Math.random() * 1.5 - 0.75,
            speedY: Math.random() * 1.5 - 1.0,
            life: 0,
            maxLife: Math.random() * 20 + 15,
            isHeart,
          });
        }
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("touchmove", handleTouchMove, { passive: true });

    // Star sparkle path helper
    const drawStarSparkle = (ctx: CanvasRenderingContext2D, x: number, y: number, s: number, color: string, alpha: number) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.beginPath();
      ctx.fillStyle = color;
      ctx.globalAlpha = alpha;

      ctx.moveTo(0, -s);
      ctx.quadraticCurveTo(0, 0, s, 0);
      ctx.quadraticCurveTo(0, 0, 0, s);
      ctx.quadraticCurveTo(0, 0, -s, 0);
      ctx.quadraticCurveTo(0, 0, 0, -s);

      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };

    // Heart path helper
    const drawHeartSparkle = (ctx: CanvasRenderingContext2D, x: number, y: number, s: number, color: string, alpha: number) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(s / 10, s / 10);
      ctx.beginPath();
      ctx.fillStyle = color;
      ctx.globalAlpha = alpha;

      ctx.moveTo(0, 3);
      ctx.bezierCurveTo(2, -2, 8, -2, 8, 3);
      ctx.bezierCurveTo(8, 7, 4, 11, 0, 15);
      ctx.bezierCurveTo(-4, 11, -8, 7, -8, 3);
      ctx.bezierCurveTo(-8, -2, -2, -2, 0, 3);

      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };

    const updateAndDraw = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = sparkles.length - 1; i >= 0; i--) {
        const s = sparkles[i];
        s.life++;

        // Calculate fading opacity
        s.alpha = 1.0 - s.life / s.maxLife;

        // Apply physics
        s.x += s.speedX;
        s.y += s.speedY;
        s.speedY += 0.01; // subtle downward gravity gravity pull

        // Draw sparkle
        if (s.isHeart) {
          drawHeartSparkle(ctx, s.x, s.y, s.size, s.color, s.alpha);
        } else {
          drawStarSparkle(ctx, s.x, s.y, s.size, s.color, s.alpha);
        }

        // Remove dead particles
        if (s.life >= s.maxLife) {
          sparkles.splice(i, 1);
        }
      }

      animationId = requestAnimationFrame(updateAndDraw);
    };

    updateAndDraw();

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("touchmove", handleTouchMove);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-50 block"
    />
  );
}
