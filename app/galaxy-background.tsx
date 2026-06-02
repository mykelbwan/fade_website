"use client";

import { useEffect, useRef } from "react";

type Star = {
  x: number;
  y: number;
  r: number;
  alpha: number;
  twinkleSpeed: number;
  twinkleOffset: number;
  drift: number;
};

type Nebula = {
  cx: number;
  cy: number;
  rx: number;
  ry: number;
  r: number;
  g: number;
  b: number;
  alpha: number;
};

type Shooter = {
  x: number;
  y: number;
  len: number;
  speed: number;
  angle: number;
  alpha: number;
  life: number;
  decay: number;
};

const randomBetween = (a: number, b: number) => a + Math.random() * (b - a);

export function GalaxyBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");

    if (!canvas || !ctx) {
      return;
    }

    const canvasEl = canvas;
    const context = ctx;

    let width = 0;
    let height = 0;
    let frame = 0;
    let time = 0;
    let nextShooter = Date.now() + randomBetween(3500, 8000);

    const stars: Star[] = Array.from({ length: 320 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: Math.random() * 1.4 + 0.2,
      alpha: Math.random() * 0.7 + 0.15,
      twinkleSpeed: Math.random() * 0.008 + 0.002,
      twinkleOffset: Math.random() * Math.PI * 2,
      drift: (Math.random() - 0.5) * 0.00004,
    }));

    const nebulae: Nebula[] = [
      { cx: 0.78, cy: 0.28, rx: 0.38, ry: 0.28, r: 255, g: 115, b: 22, alpha: 0.055 },
      { cx: 0.18, cy: 0.72, rx: 0.3, ry: 0.22, r: 168, g: 200, b: 0, alpha: 0.04 },
      { cx: 0.5, cy: 0.05, rx: 0.45, ry: 0.18, r: 249, g: 80, b: 10, alpha: 0.03 },
      { cx: 0.85, cy: 0.6, rx: 0.22, ry: 0.18, r: 140, g: 210, b: 0, alpha: 0.025 },
    ];

    const shooters: Shooter[] = [];

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      canvasEl.width = width;
      canvasEl.height = height;
    }

    function spawnShooter() {
      shooters.push({
        x: Math.random() * width,
        y: Math.random() * height * 0.5,
        len: Math.random() * 120 + 60,
        speed: Math.random() * 6 + 5,
        angle: Math.PI / 4 + (Math.random() - 0.5) * 0.4,
        alpha: 0.8,
        life: 1,
        decay: Math.random() * 0.015 + 0.012,
      });
    }

    function drawNebulae() {
      nebulae.forEach((n) => {
        const gx = n.cx * width;
        const gy = n.cy * height;
        const grad = context.createRadialGradient(gx, gy, 0, gx, gy, n.rx * width);

        grad.addColorStop(0, `rgba(${n.r},${n.g},${n.b},${n.alpha})`);
        grad.addColorStop(0.5, `rgba(${n.r},${n.g},${n.b},${n.alpha * 0.4})`);
        grad.addColorStop(1, `rgba(${n.r},${n.g},${n.b},0)`);

        context.save();
        context.scale(1, n.ry / n.rx);
        context.fillStyle = grad;
        context.beginPath();
        context.arc(gx, gy * (n.rx / n.ry), n.rx * width, 0, Math.PI * 2);
        context.fill();
        context.restore();
      });
    }

    function drawStars() {
      stars.forEach((star) => {
        star.x += star.drift;
        if (star.x > 1) star.x = 0;
        if (star.x < 0) star.x = 1;

        const twinkle =
          star.alpha * (0.6 + 0.4 * Math.sin(time * star.twinkleSpeed * 60 + star.twinkleOffset));
        const x = star.x * width;
        const y = star.y * height;

        context.beginPath();
        context.arc(x, y, star.r, 0, Math.PI * 2);
        context.fillStyle = `rgba(255,255,255,${twinkle})`;
        context.fill();

        if (star.r > 1) {
          const glow = context.createRadialGradient(x, y, 0, x, y, star.r * 4);

          glow.addColorStop(0, `rgba(255,255,255,${twinkle * 0.3})`);
          glow.addColorStop(1, "rgba(255,255,255,0)");
          context.fillStyle = glow;
          context.beginPath();
          context.arc(x, y, star.r * 4, 0, Math.PI * 2);
          context.fill();
        }
      });
    }

    function drawShooters() {
      if (Date.now() > nextShooter) {
        spawnShooter();
        nextShooter = Date.now() + randomBetween(3500, 8000);
      }

      for (let i = shooters.length - 1; i >= 0; i -= 1) {
        const shooter = shooters[i];

        shooter.x += Math.cos(shooter.angle) * shooter.speed;
        shooter.y += Math.sin(shooter.angle) * shooter.speed;
        shooter.life -= shooter.decay;

        if (shooter.life <= 0) {
          shooters.splice(i, 1);
          continue;
        }

        const tailX = shooter.x - Math.cos(shooter.angle) * shooter.len;
        const tailY = shooter.y - Math.sin(shooter.angle) * shooter.len;
        const grad = context.createLinearGradient(tailX, tailY, shooter.x, shooter.y);

        grad.addColorStop(0, "rgba(255,255,255,0)");
        grad.addColorStop(1, `rgba(255,255,255,${shooter.life * 0.7})`);

        context.beginPath();
        context.moveTo(tailX, tailY);
        context.lineTo(shooter.x, shooter.y);
        context.strokeStyle = grad;
        context.lineWidth = 1.2;
        context.stroke();
      }
    }

    function draw() {
      context.clearRect(0, 0, width, height);
      drawNebulae();
      drawStars();
      drawShooters();
      time += 1;
      frame = requestAnimationFrame(draw);
    }

    resize();
    window.addEventListener("resize", resize);
    frame = requestAnimationFrame(draw);

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-0 h-full w-full opacity-[0.85]"
      aria-hidden="true"
    />
  );
}
