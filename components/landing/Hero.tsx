"use client";

import React from "react";
import Link from "next/link";
import { FiArrowRight, FiCompass } from "react-icons/fi";
import { motion } from "framer-motion";
import GradientText from "../GradientText";

export default function Hero() {
  return (
    <section className="relative w-full min-h-screen flex flex-col justify-center items-center overflow-hidden z-10 bg-black select-none py-16 px-4">
      
      {/* Background Black Hole Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover select-none pointer-events-none brightness-45 dark:brightness-35 contrast-125 z-0"
        src="/black-hole.mp4"
      />

      {/* Subtle blend gradients to top/bottom layout */}
      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-black/80 to-transparent pointer-events-none z-10" />
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-black to-transparent pointer-events-none z-10" />

      {/* Central Content Container - Transparent to keep video fully visible */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-4xl w-full text-center flex flex-col items-center gap-8 relative z-20"
      >
        {/* Corporate Cinematic Copy */}
        <div className="space-y-4 max-w-2xl">
          <h1 className="text-3xl md:text-5xl font-sans tracking-tight font-extrabold text-white leading-tight drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)] flex flex-col sm:block items-center justify-center">
            <span>In a universe full of </span><br className="hidden sm:inline" />
            <span>possibilities, be </span>
            <span className="inline-block relative">
              <GradientText
                colors={["#ebff0aff", "#e59800ff"]}
                animationSpeed={2.5}
                showBorder={false}
                className="font-space font-extrabold tracking-wide text-3xl md:text-5xl inline-block"
              >
                Unique
              </GradientText>
            </span>
          </h1>
          
          <p className="text-xs md:text-sm font-sans font-medium tracking-wide leading-relaxed text-zinc-300 max-w-xl mx-auto pt-2 drop-shadow-[0_1px_5px_rgba(0,0,0,0.5)]">
            LibreCV coordinates your credentials into a recruiter-approved outline. Completely private, secure, and formatted to pass database screenings flawlessly.
          </p>
        </div>

        {/* Buttons: One Glassmorphic, One Borderless Transparent */}
        <div className="flex flex-col sm:flex-row items-center gap-4 pt-4 z-20 w-full sm:w-auto justify-center">
          
          {/* Explore Templates Button: Transparent Background, links to /builder */}
          <Link
            href="/builder"
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-3.5 bg-transparent border-0 border-transparent text-zinc-300 hover:text-white font-sans text-xs tracking-wider font-extrabold rounded-full transition-all hover:scale-105 active:scale-95 cursor-pointer group"
          >
            <FiCompass className="w-4 h-4 transition-transform group-hover:rotate-45" />
            <span>Explore Templates</span>
          </Link>

          {/* Start Building Button: Glassmorphic Pill Button */}
          <Link
            href="/builder"
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-3.5 bg-white/10 dark:bg-white/10 backdrop-blur-md border border-white/20 hover:border-white text-white font-sans text-xs tracking-wider font-extrabold rounded-full hover:bg-white hover:text-black hover:border-white transition-all shadow-[0_0_20px_rgba(255,255,255,0.08)] hover:scale-105 duration-300 active:scale-95 cursor-pointer group"
          >
            <span>Start Building</span>
            <FiArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>

        </div>

      </motion.div>

    </section>
  );
}
