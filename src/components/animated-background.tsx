"use client";

import { useEffect, useRef } from "react";

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  hue: number;
};

export function AnimatedBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const context = canvas.getContext("2d");
    if (!context) return;

    let animationFrame = 0;
    let width = 0;
    let height = 0;
    const pointer = { x: 0.5, y: 0.35 };
    const particles: Particle[] = Array.from({ length: 64 }, (_, index) => ({
      x: Math.random(),
      y: Math.random(),
      vx: 0.0008 + (index % 5) * 0.00018,
      vy: 0.00035 + (index % 7) * 0.00008,
      r: 1.2 + (index % 4) * 0.45,
      hue: index % 3,
    }));

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.floor(width * ratio);
      canvas.height = Math.floor(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
    };

    const onPointerMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = (event.clientX - rect.left) / rect.width;
      pointer.y = (event.clientY - rect.top) / rect.height;
    };

    const drawGrid = (time: number) => {
      context.save();
      context.globalAlpha = 0.22;
      context.strokeStyle = "#7cf7d4";
      context.lineWidth = 1;
      const spacing = 72;
      const drift = (time * 0.012) % spacing;

      for (let x = -spacing + drift; x < width + spacing; x += spacing) {
        context.beginPath();
        context.moveTo(x, 0);
        context.lineTo(x + height * 0.16, height);
        context.stroke();
      }

      context.globalAlpha = 0.16;
      context.strokeStyle = "#d7ff6b";
      for (let y = -spacing + drift; y < height + spacing; y += spacing) {
        context.beginPath();
        context.moveTo(0, y);
        context.lineTo(width, y - width * 0.08);
        context.stroke();
      }
      context.restore();
    };

    const draw = (time: number) => {
      context.clearRect(0, 0, width, height);
      const gradient = context.createLinearGradient(0, 0, width, height);
      gradient.addColorStop(0, "#050608");
      gradient.addColorStop(0.48, "#07100f");
      gradient.addColorStop(1, "#0d1208");
      context.fillStyle = gradient;
      context.fillRect(0, 0, width, height);

      drawGrid(time);

      const hubX = width * (0.64 + (pointer.x - 0.5) * 0.08);
      const hubY = height * (0.42 + (pointer.y - 0.5) * 0.08);

      particles.forEach((particle, index) => {
        particle.x += particle.vx;
        particle.y += particle.vy * Math.sin(time * 0.0002 + index);
        if (particle.x > 1.08) particle.x = -0.08;
        if (particle.y > 1.05) particle.y = -0.05;
        if (particle.y < -0.05) particle.y = 1.05;

        const x = particle.x * width;
        const y = particle.y * height;
        const pulse = 0.65 + Math.sin(time * 0.003 + index) * 0.35;
        const color = particle.hue === 0 ? "#7cf7d4" : particle.hue === 1 ? "#d7ff6b" : "#ffffff";

        context.save();
        context.globalAlpha = 0.08 + pulse * 0.1;
        context.strokeStyle = color;
        context.lineWidth = 1;
        context.beginPath();
        context.moveTo(x, y);
        context.quadraticCurveTo((x + hubX) / 2, y - 36, hubX, hubY);
        context.stroke();
        context.restore();

        context.save();
        context.globalAlpha = 0.5 + pulse * 0.35;
        context.fillStyle = color;
        context.beginPath();
        context.arc(x, y, particle.r + pulse * 0.9, 0, Math.PI * 2);
        context.fill();
        context.restore();
      });

      context.save();
      context.globalAlpha = 0.82;
      context.strokeStyle = "#ffffff";
      context.lineWidth = 1.5;
      context.beginPath();
      context.arc(hubX, hubY, 46 + Math.sin(time * 0.002) * 3, 0, Math.PI * 2);
      context.stroke();
      context.globalAlpha = 0.95;
      context.fillStyle = "#7cf7d4";
      context.beginPath();
      context.arc(hubX, hubY, 6, 0, Math.PI * 2);
      context.fill();
      context.restore();

      animationFrame = window.requestAnimationFrame(draw);
    };

    resize();
    canvas.addEventListener("pointermove", onPointerMove);
    window.addEventListener("resize", resize);
    animationFrame = window.requestAnimationFrame(draw);

    return () => {
      window.cancelAnimationFrame(animationFrame);
      canvas.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="hero-scene" aria-hidden="true" />;
}
