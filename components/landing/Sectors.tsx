"use client";

import React from "react";
import { FiBriefcase, FiCode, FiAward, FiSettings } from "react-icons/fi";
import { motion } from "framer-motion";

export default function Sectors() {
  const templates = [
    {
      name: "The Classic Executive",
      desc: "Deep, traditional typography with a formal centered header. Perfect for corporate administration, finance, and senior leadership positions.",
      icon: FiBriefcase,
      accentClass: "bg-blue-600 dark:bg-blue-500",
      // Miniature visual representation of the template
      miniLayout: (
        <div className="w-full h-24 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-2 flex flex-col gap-1.5 rounded shadow-sm">
          {/* Centered header mock */}
          <div className="w-1/2 h-2 bg-zinc-300 dark:bg-zinc-700 mx-auto rounded-full" />
          <div className="w-3/4 h-1 bg-zinc-200 dark:bg-zinc-800 mx-auto rounded-full" />
          {/* Sections */}
          <div className="w-full border-t border-zinc-200 dark:border-zinc-800 my-1" />
          <div className="flex justify-between items-center">
            <div className="w-1/3 h-1.5 bg-zinc-300 dark:bg-zinc-700 rounded-full" />
            <div className="w-1/4 h-1 bg-zinc-200 dark:bg-zinc-800 rounded-full" />
          </div>
          <div className="w-4/5 h-1 bg-zinc-150 dark:bg-zinc-800 rounded-full" />
          <div className="w-11/12 h-1 bg-zinc-150 dark:bg-zinc-800 rounded-full" />
        </div>
      )
    },
    {
      name: "The Modern Innovator",
      desc: "Clean geometric grids featuring interactive skill pills and a compact layout. Ideal for software developers, product managers, and startups.",
      icon: FiCode,
      accentClass: "bg-amber-500",
      miniLayout: (
        <div className="w-full h-24 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-2 flex gap-2 rounded shadow-sm">
          {/* Asymmetric layout side column */}
          <div className="w-1/3 border-r border-zinc-200 dark:border-zinc-800 pr-1.5 flex flex-col gap-1.5">
            <div className="w-4 h-4 bg-zinc-350 dark:bg-zinc-700 rounded-full" />
            <div className="w-full h-1 bg-zinc-250 dark:bg-zinc-700 rounded-full" />
            <div className="w-2/3 h-1 bg-zinc-250 dark:bg-zinc-700 rounded-full" />
            <div className="flex gap-1 flex-wrap mt-1">
              <span className="w-3 h-1.5 bg-amber-500/30 rounded-full" />
              <span className="w-4 h-1.5 bg-amber-500/30 rounded-full" />
            </div>
          </div>
          {/* Main content column */}
          <div className="w-2/3 flex flex-col gap-1.5 pl-0.5">
            <div className="w-1/2 h-2 bg-zinc-300 dark:bg-zinc-700 rounded-full" />
            <div className="w-1/3 h-1 bg-zinc-200 dark:bg-zinc-800 rounded-full" />
            <div className="w-full h-1.5 bg-zinc-150 dark:bg-zinc-800 rounded-full" />
            <div className="w-5/6 h-1 bg-zinc-150 dark:bg-zinc-800 rounded-full" />
          </div>
        </div>
      )
    },
    {
      name: "The Academic Scholar",
      desc: "Elegant serif fonts structured to accommodate dense information, publications, research fellowships, and teaching credentials.",
      icon: FiAward,
      accentClass: "bg-emerald-600 dark:bg-emerald-500",
      miniLayout: (
        <div className="w-full h-24 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-2 flex flex-col gap-1.5 rounded shadow-sm">
          {/* Centered clean header */}
          <div className="w-2/3 h-2 bg-zinc-300 dark:bg-zinc-700 mx-auto rounded-full" />
          <div className="w-full border-t border-zinc-200 dark:border-zinc-800 my-1" />
          {/* Continuous clean text lines */}
          <div className="w-1/4 h-2 bg-zinc-300 dark:bg-zinc-700 rounded-full" />
          <div className="w-full h-1 bg-zinc-150 dark:bg-zinc-800 rounded-full" />
          <div className="w-11/12 h-1 bg-zinc-150 dark:bg-zinc-800 rounded-full" />
          <div className="w-5/6 h-1 bg-zinc-150 dark:bg-zinc-800 rounded-full" />
        </div>
      )
    },
    {
      name: "The Operations Expert",
      desc: "Compact tables and metric-focused timelines that cleanly isolate milestones, certifications, safety records, and technical proficiencies.",
      icon: FiSettings,
      accentClass: "bg-purple-600 dark:bg-purple-500",
      miniLayout: (
        <div className="w-full h-24 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-2 flex flex-col gap-2 rounded shadow-sm">
          {/* Header left */}
          <div className="flex justify-between items-center">
            <div className="w-1/3 h-2 bg-zinc-300 dark:bg-zinc-700 rounded-full" />
            <div className="w-1/4 h-1.5 bg-zinc-200 dark:bg-zinc-800 rounded-full" />
          </div>
          {/* Bordered metrics grid */}
          <div className="grid grid-cols-3 gap-1 border border-zinc-150 dark:border-zinc-800 p-1 bg-zinc-50 dark:bg-zinc-950 rounded">
            <div className="h-4 bg-zinc-200 dark:bg-zinc-850 rounded" />
            <div className="h-4 bg-zinc-200 dark:bg-zinc-850 rounded" />
            <div className="h-4 bg-zinc-200 dark:bg-zinc-850 rounded" />
          </div>
          <div className="w-4/5 h-1 bg-zinc-150 dark:bg-zinc-800 rounded-full" />
        </div>
      )
    }
  ];

  return (
    <section id="industries" className="relative w-full py-24 md:py-32 z-10 bg-white dark:bg-[#030303]">
      <div className="max-w-7xl mx-auto px-6 space-y-16">
        
        {/* Section Header */}
        <div className="max-w-3xl space-y-3 font-sans text-left">
          <span className="text-xs tracking-wider text-amber-600 dark:text-amber-500 font-bold font-space uppercase">
            Curated Styles
          </span>
          <h2 className="text-2xl md:text-4xl font-extrabold tracking-tight text-zinc-950 dark:text-white leading-none">
            Tailored resume layouts for every sector
          </h2>
          <p className="text-xs md:text-sm text-zinc-500 dark:text-zinc-400 tracking-wide pt-2 max-w-xl">
            Choose from beautiful preset designs optimized to highlight your true strengths to recruiters. Perfect formatting is guaranteed.
          </p>
        </div>

        {/* Templates Showcase Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full pt-4">
          {templates.map((tpl, index) => {
            const Icon = tpl.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group p-6 bg-zinc-50/50 dark:bg-zinc-950/20 border border-zinc-200/80 dark:border-zinc-900/50 rounded-2xl text-left flex flex-col justify-between relative hover:shadow-2xl hover:shadow-amber-500/3 hover:bg-white dark:hover:bg-zinc-950/40 hover:border-amber-500/30 transition-all duration-300"
              >
                <div className="flex flex-col gap-6">
                  {/* Miniature template sheet representation */}
                  <div className="transition-transform duration-300 group-hover:scale-[1.02]">
                    {tpl.miniLayout}
                  </div>

                  <div className="flex gap-4 items-start">
                    {/* Floating Icon badge */}
                    <div className="p-3 bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-950 dark:text-white rounded-xl transition-all duration-300 group-hover:bg-amber-500 group-hover:text-white dark:group-hover:bg-amber-500 dark:group-hover:text-black group-hover:border-amber-500 dark:group-hover:border-amber-500 shrink-0">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="space-y-1.5">
                      <h4 className="text-sm font-sans font-bold text-zinc-950 dark:text-zinc-100 tracking-wide transition-colors group-hover:text-amber-600 dark:group-hover:text-amber-500">
                        {tpl.name}
                      </h4>
                      <p className="text-xs md:text-sm font-sans text-zinc-500 dark:text-zinc-400 leading-relaxed font-medium">
                        {tpl.desc}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="w-full border-t border-zinc-200 dark:border-zinc-850 mt-6 pt-4 flex justify-between items-center">
                  <span className="text-[10px] font-sans text-zinc-400 font-bold uppercase tracking-wider">
                    Layout Preset
                  </span>
                  <span className={`w-2 h-2 rounded-full ${tpl.accentClass}`} />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
