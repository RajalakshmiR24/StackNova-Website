"use client";

import React, { useEffect, useRef, useState } from "react";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
  star: boolean;
}

const DARK_COLORS = ["#9353FF", "#5578FF", "#F0B042", "#C9A3FF", "#F7C96D"];
const LIGHT_COLORS = ["#7C2AE8", "#345CFF", "#D98A1C", "#9B4DFF", "#E89B2D"];

/**
 * Interactive StackNova cursor experience:
 * - Soft ambient radial aura following the pointer
 * - Smooth spring-interpolated outer ring + crisp inner dot that react to links/buttons/presses
 * - Subtle 60fps canvas nova-spark trail (echoing the logo's four-point star & ribbon palette)
 * Automatically disabled on touch devices and when prefers-reduced-motion is enabled.
 */
export function NovaCursor() {
  const [enabled, setEnabled] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (!finePointer.matches || reduced.matches) {
      setEnabled(false);
      return;
    }

    setEnabled(true);
    document.documentElement.classList.add("has-nova-cursor");

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d") ?? null;

    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      if (!canvas) return;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      if (ctx) {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
    };
    resize();
    window.addEventListener("resize", resize);

    let targetX = -200;
    let targetY = -200;
    let ringX = -200;
    let ringY = -200;
    let glowX = -200;
    let glowY = -200;
    let lastSpawnX = -200;
    let lastSpawnY = -200;
    let isVisible = false;
    let isHoveringInteractive = false;
    let isHoveringInput = false;
    let isPressed = false;
    let ringScale = 1;
    let targetRingScale = 1;

    const particles: Particle[] = [];

    const drawStar = (
      context: CanvasRenderingContext2D,
      cx: number,
      cy: number,
      r: number
    ) => {
      context.beginPath();
      context.moveTo(cx, cy - r);
      context.quadraticCurveTo(cx, cy, cx + r, cy);
      context.quadraticCurveTo(cx, cy, cx, cy + r);
      context.quadraticCurveTo(cx, cy, cx - r, cy);
      context.quadraticCurveTo(cx, cy, cx, cy - r);
      context.closePath();
      context.fill();
    };

    const spawnParticles = (x: number, y: number, count: number, burst = false) => {
      const isDark = document.documentElement.classList.contains("dark");
      const palette = isDark ? DARK_COLORS : LIGHT_COLORS;

      for (let i = 0; i < count; i++) {
        if (particles.length > 70) particles.shift();
        const angle = Math.random() * Math.PI * 2;
        const speed = burst
          ? 0.9 + Math.random() * 2.4
          : 0.25 + Math.random() * 0.9;
        particles.push({
          x: x + (Math.random() - 0.5) * 6,
          y: y + (Math.random() - 0.5) * 6,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - (burst ? 0.3 : 0.15),
          life: 1,
          maxLife: burst ? 28 + Math.random() * 18 : 20 + Math.random() * 16,
          size: burst ? 3.2 + Math.random() * 3.8 : 2.1 + Math.random() * 2.8,
          color: palette[Math.floor(Math.random() * palette.length)],
          star: burst ? Math.random() > 0.3 : Math.random() > 0.65,
        });
      }
    };

    const updateInteractiveState = (target: EventTarget | null) => {
      if (!(target instanceof Element)) {
        isHoveringInteractive = false;
        isHoveringInput = false;
        return;
      }
      isHoveringInput = Boolean(
        target.closest("input, textarea, select, [contenteditable='true']")
      );
      isHoveringInteractive = Boolean(
        target.closest(
          "a, button, [role='button'], [role='tab'], summary, label[for]"
        )
      );
    };

    const onMouseMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!isVisible) {
        ringX = targetX;
        ringY = targetY;
        glowX = targetX;
        glowY = targetY;
        lastSpawnX = targetX;
        lastSpawnY = targetY;
        isVisible = true;
      }

      updateInteractiveState(e.target);

      const dist = Math.hypot(targetX - lastSpawnX, targetY - lastSpawnY);
      if (dist >= 10) {
        spawnParticles(targetX, targetY, dist > 40 ? 2 : 1, false);
        lastSpawnX = targetX;
        lastSpawnY = targetY;
      }
    };

    const onMouseDown = (e: MouseEvent) => {
      isPressed = true;
      spawnParticles(e.clientX, e.clientY, 8, true);
    };

    const onMouseUp = () => {
      isPressed = false;
    };

    const onMouseLeave = () => {
      isVisible = false;
    };

    const onMouseEnter = () => {
      isVisible = true;
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("mousedown", onMouseDown, { passive: true });
    window.addEventListener("mouseup", onMouseUp, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave);
    document.addEventListener("mouseenter", onMouseEnter);

    let rafId = 0;

    const tick = () => {
      ringX += (targetX - ringX) * 0.18;
      ringY += (targetY - ringY) * 0.18;
      glowX += (targetX - glowX) * 0.08;
      glowY += (targetY - glowY) * 0.08;

      if (isPressed) {
        targetRingScale = 0.72;
      } else if (isHoveringInteractive) {
        targetRingScale = 1.68;
      } else if (isHoveringInput) {
        targetRingScale = 0.5;
      } else {
        targetRingScale = 1;
      }
      ringScale += (targetRingScale - ringScale) * 0.2;

      const dotEl = dotRef.current;
      const ringEl = ringRef.current;
      const glowEl = glowRef.current;

      if (dotEl) {
        dotEl.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) translate(-50%, -50%) scale(${isPressed ? 0.75 : isHoveringInteractive ? 0.65 : 1})`;
        dotEl.style.opacity = isVisible && !isHoveringInput ? "1" : "0";
      }

      if (ringEl) {
        ringEl.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) scale(${ringScale})`;
        ringEl.style.opacity = isVisible && !isHoveringInput ? "1" : "0";
        if (isHoveringInteractive) {
          ringEl.dataset.active = "true";
        } else {
          delete ringEl.dataset.active;
        }
      }

      if (glowEl) {
        glowEl.style.transform = `translate3d(${glowX}px, ${glowY}px, 0) translate(-50%, -50%)`;
        glowEl.style.opacity = isVisible ? "1" : "0";
      }

      // Render starlight particle trail
      if (ctx && canvas) {
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
        for (let i = particles.length - 1; i >= 0; i--) {
          const p = particles[i];
          p.x += p.vx;
          p.y += p.vy;
          p.vx *= 0.96;
          p.vy *= 0.96;
          p.life -= 1 / p.maxLife;

          if (p.life <= 0) {
            particles.splice(i, 1);
            continue;
          }

          ctx.save();
          ctx.globalAlpha = Math.max(0, p.life * 0.85);
          ctx.fillStyle = p.color;
          const drawSize = p.size * (0.4 + p.life * 0.6);
          if (p.star) {
            drawStar(ctx, p.x, p.y, drawSize * 1.45);
          } else {
            ctx.beginPath();
            ctx.arc(p.x, p.y, drawSize * 0.58, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", onMouseUp);
      document.removeEventListener("mouseleave", onMouseLeave);
      document.removeEventListener("mouseenter", onMouseEnter);
      document.documentElement.classList.remove("has-nova-cursor");
    };
  }, []);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden">
      {/* Ambient radial spotlight following the pointer */}
      <div
        ref={glowRef}
        className="nova-cursor-glow pointer-events-none fixed left-0 top-0 h-[360px] w-[360px] rounded-full opacity-0 transition-opacity duration-300"
      />

      {/* Starlight trail canvas */}
      <canvas
        ref={canvasRef}
        className="pointer-events-none fixed inset-0 h-full w-full"
      />

      {/* Trailing spring ring */}
      <div
        ref={ringRef}
        className="nova-cursor-ring pointer-events-none fixed left-0 top-0 h-9 w-9 rounded-full opacity-0 transition-opacity duration-200"
      />

      {/* Crisp inner core dot */}
      <div
        ref={dotRef}
        className="nova-cursor-dot pointer-events-none fixed left-0 top-0 h-2.5 w-2.5 rounded-full opacity-0 transition-opacity duration-150"
      />
    </div>
  );
}

