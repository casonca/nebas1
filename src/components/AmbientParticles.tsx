import React, { useEffect, useRef } from "react";

export default function AmbientParticles() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let mouse = { x: -1000, y: -1000 };

    let particles: Array<{
      x: number;
      y: number;
      baseX: number;
      baseY: number;
      size: number;
      speedX: number;
      speedY: number;
      opacity: number;
      fadeSpeed: number;
    }> = [];

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    const handleMouseLeave = () => {
      mouse.x = -1000;
      mouse.y = -1000;
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseleave", handleMouseLeave);

    // Initial particle pool with custom initial offsets
    const particleCount = 60; // increased density for premium atmosphere
    for (let i = 0; i < particleCount; i++) {
      const rx = Math.random() * canvas.width;
      const ry = Math.random() * canvas.height;
      particles.push({
        x: rx,
        y: ry,
        baseX: rx,
        baseY: ry,
        size: Math.random() * 2 + 0.4, // micro variance
        speedX: (Math.random() - 0.5) * 0.15,
        speedY: (Math.random() - 0.25) * 0.2, // slight floating drift
        opacity: Math.random() * 0.35 + 0.15,
        fadeSpeed: (Math.random() - 0.5) * 0.003,
      });
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p) => {
        // Linear float movement
        p.x += p.speedX;
        p.y += p.speedY;

        // Custom mouse repellent calculations (Awwwards space magnetic feel)
        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const forceLimit = 150; // pixels range

        if (dist < forceLimit) {
          const force = (forceLimit - dist) / forceLimit; // scaling from 0 to 1
          const dirX = dx / dist;
          const dirY = dy / dist;
          
          // Repelling drift force
          const easeAmount = force * 4.5;
          p.x += dirX * easeAmount;
          p.y += dirY * easeAmount;
        }

        // Out-of-bounds wrapper resets
        if (p.x < -10) p.x = canvas.width + 10;
        if (p.x > canvas.width + 10) p.x = -10;
        if (p.y < -10) p.y = canvas.height + 10;
        if (p.y > canvas.height + 10) p.y = -10;

        // Oscillate transparency for premium shimmer effect
        p.opacity += p.fadeSpeed;
        if (p.opacity <= 0.05 || p.opacity >= 0.55) {
          p.fadeSpeed = -p.fadeSpeed;
        }

        // Render shimmering circles
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(223, 213, 198, ${Math.max(0.01, p.opacity)})`; // elegant warm-beige
        ctx.shadowColor = "rgba(212, 175, 55, 0.35)";
        ctx.shadowBlur = p.size * 3;
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseleave", handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none z-10 opacity-70"
    />
  );
}
