"use client";

import React, { useEffect } from "react";
import Lenis from "lenis";
import Hero from "../components/landing/Hero";

export default function LandingClient() {
  // Initialize Lenis momentum smooth scroll
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.4,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    let frameId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(frameId);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="w-full bg-zinc-50 dark:bg-[#030303] text-zinc-900 dark:text-zinc-100 font-sans transition-colors duration-300 relative flex flex-col rounded-none overflow-hidden">
      
      {/* Soft elegant top radial gold/amber ambient light to bleed in from black hole theme */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden select-none">
        <div className="absolute top-[20%] left-1/4 -translate-x-1/2 w-[400px] h-[400px] rounded-full bg-amber-500/5 dark:bg-amber-500/3 blur-[120px]" />
      </div>

      {/* Core Hero Component */}
      <Hero />

    </div>
  );
}
