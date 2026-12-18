"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { HeroIllustration } from "./hero-illustration";

const HeroCanvas = dynamic(() => import("./hero-canvas"), { ssr: false, loading: () => null });

function supportsWebGL() {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl2"));
  } catch {
    return false;
  }
}

function savesData() {
  const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  return connection?.saveData === true;
}

export function HeroVisual() {
  const host = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const element = host.current;
    if (!element) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let idle: number | undefined;
    let timer: number | undefined;
    let observer: IntersectionObserver | undefined;
    const cancel = () => {
      observer?.disconnect();
      if (idle !== undefined) window.cancelIdleCallback(idle);
      if (timer !== undefined) window.clearTimeout(timer);
    };
    const start = () => {
      if (motion.matches || savesData() || !("IntersectionObserver" in window) || !supportsWebGL())
        return;
      // Load the scene only once the hero is on screen and the page has gone idle,
      // so the static poster stays the first paint and the 3D chunk never blocks it.
      observer = new IntersectionObserver(
        (entries) => {
          if (!entries.some((entry) => entry.intersectionRatio >= 0.35)) return;
          observer?.disconnect();
          if (typeof window.requestIdleCallback === "function")
            idle = window.requestIdleCallback(() => setEnabled(true), { timeout: 1800 });
          else timer = window.setTimeout(() => setEnabled(true), 400);
          // On phones the visual sits below the fold, so the scene waits until it is scrolled to.
        },
        { threshold: 0.35 },
      );
      observer.observe(element);
    };
    const onMotionChange = () => {
      cancel();
      if (motion.matches) {
        setEnabled(false);
        setReady(false);
      } else start();
    };
    start();
    motion.addEventListener("change", onMotionChange);
    return () => {
      motion.removeEventListener("change", onMotionChange);
      cancel();
    };
  }, []);

  return (
    <div ref={host} className="hero-visual" data-ready={ready ? "true" : "false"}>
      <HeroIllustration />
      {enabled ? <HeroCanvas onReady={() => setReady(true)} /> : null}
    </div>
  );
}
