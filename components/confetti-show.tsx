"use client";

import { useEffect, useRef } from "react";
import confetti, { type Options, type Shape } from "canvas-confetti";

const BURST_INTERVAL_MS = 2500;
const BRAND_COLORS = ["#f472b6", "#a78bfa", "#fde68a", "#86efac", "#7dd3fc"];

const celebrationBurst: Options = {
  particleCount: 200,
  spread: 100,
  startVelocity: 45,
  origin: { y: 0.6 },
  shapes: ["star", "circle", "square"] as Shape[],
  scalar: 1.2,
  colors: BRAND_COLORS,
  disableForReducedMotion: true,
};

const sideBurst = (side: "left" | "right"): Options => ({
  particleCount: 60,
  angle: side === "left" ? 60 : 120,
  spread: 70,
  startVelocity: 55,
  origin: { x: side === "left" ? 0 : 1, y: 0.7 },
  colors: BRAND_COLORS,
  disableForReducedMotion: true,
});

export default function ConfettiShow() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;

    // useWorker: false avoids blob: Worker creation, which strict CSPs block.
    const fire = confetti.create(canvas, { useWorker: false, resize: true });

    fire(celebrationBurst);

    const interval = window.setInterval(() => {
      fire(sideBurst("left"));
      fire(sideBurst("right"));
    }, BURST_INTERVAL_MS);

    return () => {
      window.clearInterval(interval);
      fire.reset();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 h-full w-full"
    />
  );
}
