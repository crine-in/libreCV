"use client";

import React from "react";
import { FiEdit3, FiAward, FiSliders, FiHeart } from "react-icons/fi";
import { motion } from "framer-motion";

export default function Features() {
  const features = [
    {
      title: "Direct Sheet Editor",
      description: "Click and type directly on your resume layout. No tedious multi-step forms—just a clean, visual canvas that formats itself automatically as you write.",
      icon: FiEdit3,
      glowColor: "group-hover:bg-amber-500/10 dark:group-hover:bg-amber-500/5",
      borderColor: "hover:border-amber-500/30"
    },
    {
      title: "Smart Phrase Refiner",
      description: "Powered by private, local AI models. Instantly polish raw notes into high-impact professional statements that highlight your genuine career results.",
      icon: FiAward,
      glowColor: "group-hover:bg-amber-500/10 dark:group-hover:bg-amber-500/5",
      borderColor: "hover:border-amber-500/30"
    },
    {
      title: "Recruiter-Approved Formats",
      description: "Engineered to pass standard corporate database screenings. Clean, minimalist typographic structures focus entirely on your professional credentials.",
      icon: FiSliders,
      glowColor: "group-hover:bg-amber-500/10 dark:group-hover:bg-amber-500/5",
      borderColor: "hover:border-amber-500/30"
    },
    {
      title: "100% Private & Open Source",
      description: "Total ownership of your personal data. All information is saved locally on your device. Free of tracking, ads, forced account registrations, or paywalls.",
      icon: FiHeart,
      glowColor: "group-hover:bg-amber-500/10 dark:group-hover:bg-amber-500/5",
      borderColor: "hover:border-amber-500/30"
    }
  ];

  return (
    <section id="features" className="relative w-full py-24 md:py-32 z-10 bg-white dark:bg-[#030303]">
      <div className="max-w-7xl mx-auto px-6 space-y-16">
        
        {/* Section Header */}
        <div className="max-w-3xl space-y-3 font-sans text-left">
          <span className="text-xs tracking-wider text-amber-600 dark:text-amber-500 font-bold font-space uppercase">
            Workspace Capabilities
          </span>
          <h2 className="text-2xl md:text-4xl font-extrabold tracking-tight text-zinc-950 dark:text-white leading-none">
            A beautiful, friction-free writing workspace
          </h2>
          <p className="text-xs md:text-sm text-zinc-500 dark:text-zinc-400 tracking-wide pt-2 max-w-xl">
            Designed to remove all the formatting headaches from building resumes. Focus entirely on telling your professional story.
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full pt-4">
          {features.map((feat, index) => {
            const Icon = feat.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`group p-8 bg-zinc-50/50 dark:bg-zinc-950/20 border border-zinc-200/80 dark:border-zinc-900/50 rounded-2xl text-left transition-all duration-300 relative select-none hover:shadow-2xl hover:shadow-amber-500/3 hover:bg-white dark:hover:bg-zinc-950/40 ${feat.borderColor}`}
              >
                {/* Background Ambient Glow Accent */}
                <div className={`absolute inset-0 rounded-2xl transition-all duration-500 pointer-events-none opacity-0 group-hover:opacity-100 ${feat.glowColor}`} />

                <div className="flex gap-6 items-start relative z-10">
                  <div className="p-3.5 bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-950 dark:text-white rounded-xl shrink-0 transition-all duration-300 group-hover:bg-amber-500 group-hover:text-white dark:group-hover:bg-amber-500 dark:group-hover:text-black group-hover:border-amber-500 dark:group-hover:border-amber-500 shadow-sm">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-sm font-sans font-bold text-zinc-950 dark:text-white tracking-wide transition-colors group-hover:text-amber-600 dark:group-hover:text-amber-500">
                      {feat.title}
                    </h3>
                    <p className="text-xs md:text-sm text-zinc-500 leading-relaxed dark:text-zinc-400 font-sans tracking-normal font-medium">
                      {feat.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
