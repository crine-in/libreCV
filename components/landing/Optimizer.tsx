"use client";

import React, { useState, useEffect } from "react";
import { FiCpu, FiLock, FiStar, FiFileText } from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";

export default function Optimizer() {
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStep(prev => (prev + 1) % 3);
    }, 4500);
    return () => clearInterval(interval);
  }, []);

  const writingExamples = [
    {
      draft: "i looked after 20 patients daily and made sure shift handover was faster",
      refined: "Supervised clinical care for 20+ patients daily; optimized shift transitions to reduce handover times by 15%.",
      profession: "Healthcare & Care Operations"
    },
    {
      draft: "i led a team of 4 to make the system load in less than 1 second",
      refined: "Led a engineering team of four to optimize system latency, successfully reducing page load speeds under one second.",
      profession: "Software & Technology"
    },
    {
      draft: "i changed delivery route schedules and saved fuel costs",
      refined: "Redesigned scheduling and regional transport routes, delivering a 12% reduction in fleet fuel costs.",
      profession: "Logistics & Supply Chain"
    }
  ];

  return (
    <section id="compliance" className="relative w-full py-24 md:py-32 z-10 bg-white dark:bg-[#030303]">
      <div className="max-w-7xl mx-auto px-6 space-y-16">
        
        {/* Section Header */}
        <div className="max-w-3xl space-y-3 font-sans text-left">
          <span className="text-xs tracking-wider text-amber-600 dark:text-amber-500 font-bold font-space uppercase">
            AI Highlights
          </span>
          <h2 className="text-2xl md:text-4xl font-extrabold tracking-tight text-zinc-950 dark:text-white leading-none">
            Refine your writing into recruiter-approved statements
          </h2>
          <p className="text-xs md:text-sm text-zinc-500 dark:text-zinc-400 tracking-wide pt-2 max-w-xl">
            Tired of struggling with bullet points? Our secure writing assistant guides you to present your achievements with absolute clarity.
          </p>
        </div>

        {/* Console & Features Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center w-full pt-4">
          
          {/* Interactive AI Refiner Console */}
          <div className="border border-zinc-200/80 dark:border-zinc-900/60 p-6 bg-zinc-50/50 dark:bg-zinc-950/20 rounded-2xl shadow-xl relative overflow-hidden">
            
            {/* Ambient amber glow behind console */}
            <div className="absolute top-[-50px] right-[-50px] w-[150px] h-[150px] rounded-full bg-amber-500/10 dark:bg-amber-500/5 blur-[50px] pointer-events-none" />

            {/* Header Bar */}
            <div className="w-full flex items-center justify-between border-b border-zinc-200 dark:border-zinc-900 pb-4 mb-6 select-none">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 bg-amber-500 rounded-full animate-pulse" />
                <span className="text-xs font-sans font-bold tracking-wide text-zinc-800 dark:text-zinc-200">
                  AI Writing Assistant
                </span>
              </div>
              <div className="text-[10px] font-sans text-amber-600 dark:text-amber-500 font-bold tracking-wider uppercase bg-amber-500/10 px-2 py-0.5 rounded">
                Live Console
              </div>
            </div>

            {/* Content Panel */}
            <div className="h-[240px] flex flex-col justify-between text-left p-2">
              <div className="space-y-4">
                
                {/* Step Indicators */}
                <div className="flex gap-2">
                  {writingExamples.map((_, idx) => (
                    <span 
                      key={idx} 
                      className={`h-1 flex-1 rounded-full transition-colors duration-300 ${idx === activeStep ? "bg-amber-500" : "bg-zinc-200 dark:bg-zinc-800"}`} 
                      aria-hidden="true"
                    />
                  ))}
                </div>

                {/* Draft Box */}
                <div className="space-y-1">
                  <span className="text-[10px] font-sans font-bold text-zinc-400 tracking-wide">
                    Your Initial Draft:
                  </span>
                  <p className="text-xs md:text-sm font-sans italic text-zinc-500 dark:text-zinc-400 pl-3 border-l-2 border-zinc-250 dark:border-zinc-800">
                    "{writingExamples[activeStep].draft}"
                  </p>
                </div>

                {/* Refined Box */}
                <div className="space-y-1 pt-2">
                  <span className="text-[10px] font-sans font-bold text-zinc-800 dark:text-zinc-200 tracking-wide flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 bg-amber-500 rounded-full inline-block animate-ping" />
                    AI Refined Professional Version:
                  </span>
                  <AnimatePresence mode="wait">
                    <motion.p
                      key={activeStep}
                      initial={{ opacity: 0, x: 5 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -5 }}
                      transition={{ duration: 0.3 }}
                      className="text-xs md:text-sm font-sans font-bold text-zinc-950 dark:text-white pl-3 border-l-2 border-amber-500"
                    >
                      {writingExamples[activeStep].refined}
                    </motion.p>
                  </AnimatePresence>
                </div>

              </div>

              <div className="border-t border-zinc-200 dark:border-zinc-900 pt-3 text-[10px] font-sans font-bold text-zinc-400 tracking-wider">
                Target Sector: {writingExamples[activeStep].profession}
              </div>
            </div>
          </div>

          {/* Right Column: Key Writing Values */}
          <div className="space-y-6">
            
            {/* Card 1 */}
            <div className="p-6 border border-zinc-200/80 dark:border-zinc-900/50 bg-zinc-50/50 dark:bg-zinc-950/20 text-left rounded-2xl hover:border-amber-500/30 hover:bg-white dark:hover:bg-zinc-950/40 transition-all duration-300">
              <div className="flex gap-4 items-start">
                <div className="p-3 bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-950 dark:text-white rounded-xl shrink-0">
                  <FiCpu className="w-5 h-5" />
                </div>
                <div className="space-y-1.5 text-left font-sans">
                  <h3 className="text-sm font-bold text-zinc-950 dark:text-white tracking-wide">
                    Focus on career outcomes
                  </h3>
                  <p className="text-xs md:text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed font-medium">
                    Our refiner guides you to replace generic buzzwords with measurable results and active verbs that capture the attention of busy hiring managers.
                  </p>
                </div>
              </div>
            </div>

            {/* Card 2 */}
            <div className="p-6 border border-zinc-200/80 dark:border-zinc-900/50 bg-zinc-50/50 dark:bg-zinc-950/20 text-left rounded-2xl hover:border-amber-500/30 hover:bg-white dark:hover:bg-zinc-950/40 transition-all duration-300">
              <div className="flex gap-4 items-start">
                <div className="p-3 bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-950 dark:text-white rounded-xl shrink-0">
                  <FiLock className="w-5 h-5" />
                </div>
                <div className="space-y-1.5 text-left font-sans">
                  <h3 className="text-sm font-bold text-zinc-950 dark:text-white tracking-wide">
                    Private & secure workspace
                  </h3>
                  <p className="text-xs md:text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed font-medium">
                    We process your data locally in your browser memory. Your personal information, career history, and resumes are entirely yours—never collected or uploaded.
                  </p>
                </div>
              </div>
            </div>

            {/* Card 3 */}
            <div className="p-6 border border-zinc-200/80 dark:border-zinc-900/50 bg-zinc-50/50 dark:bg-zinc-950/20 text-left rounded-2xl hover:border-amber-500/30 hover:bg-white dark:hover:bg-zinc-950/40 transition-all duration-300">
              <div className="flex gap-4 items-start">
                <div className="p-3 bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-950 dark:text-white rounded-xl shrink-0">
                  <FiStar className="w-5 h-5" />
                </div>
                <div className="space-y-1.5 text-left font-sans">
                  <h3 className="text-sm font-bold text-zinc-950 dark:text-white tracking-wide">
                    Completely free templates
                  </h3>
                  <p className="text-xs md:text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed font-medium">
                    Enjoy unrestricted access to all layouts, features, and export tools. No subscription walls, hidden download fees, or watermark prints.
                  </p>
                </div>
              </div>
            </div>

          </div>

        </div>

        {/* Elegant Creative Workspace Showcase Banner */}
        <div className="w-full border border-zinc-200/80 dark:border-zinc-900/60 p-2.5 bg-zinc-50 dark:bg-zinc-950/40 rounded-2xl shadow-xl relative overflow-hidden">
          <div className="w-full h-[220px] md:h-[400px] relative overflow-hidden rounded-xl">
            <img 
              src="https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&w=1200&q=80" 
              alt="Clean Minimalist Creative Design Workspace for Resume Writing"
              className="w-full h-full object-cover dark:opacity-75 filter brightness-95 dark:brightness-75 select-none pointer-events-none"
            />
            {/* Visual bottom banner details */}
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/50 to-transparent flex flex-col justify-end p-6 md:p-8 font-sans select-none text-left pointer-events-none">
              <span className="text-white text-sm font-bold tracking-wide flex items-center gap-2">
                <FiFileText className="w-4 h-4 text-amber-500" />
                Elegant visual standard presets
              </span>
              <span className="text-[10px] text-zinc-300 tracking-wider mt-1 font-medium">
                Perfect spacing and optimized margins built directly into every single canvas layout.
              </span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
