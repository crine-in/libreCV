"use client";

import React, { useState } from "react";
import Link from "next/link";
import { 
  Sparkles, 
  ArrowRight, 
  FileText, 
  ShieldCheck, 
  Cpu, 
  Layers, 
  Star,
  Users,
  Sprout,
  HeartHandshake,
  Compass
} from "lucide-react";

export default function Home() {
  const [hoveredFeature, setHoveredFeature] = useState<number | null>(null);

  const targetSectors = [
    { name: "Agronomists & Farmers", icon: Sprout, desc: "Quantify harvest increases, crop efficiency, and machinery management." },
    { name: "Engineers & Developers", icon: Cpu, desc: "Highlight system design, tech stack tags, and open source projects." },
    { name: "Healthcare & Caregivers", icon: HeartHandshake, desc: "Structure clinical rotations, care compliance, and patient volume statistics." },
    { name: "Logistics & Coordinators", icon: Compass, desc: "Showcase transit optimizations, fleet reduction rates, and delivery metrics." }
  ];

  const features = [
    {
      title: "Interactive Click-to-Edit",
      description: "Directly click any element on the resume paper preview to jump straight into its editor panel. Building is as easy as typing inline on Notion.",
      icon: FileText,
      color: "bg-teal-50 dark:bg-teal-950/20 text-teal-700 dark:text-teal-400"
    },
    {
      title: "Conversational Metric Booster",
      description: "Our context-aware AI reads your current role and helps you frame raw sentences into powerful, action-verb led achievements backed by real percentages.",
      icon: Sparkles,
      color: "bg-amber-50 dark:bg-amber-950/20 text-amber-600 dark:text-amber-400"
    },
    {
      title: "Jurisdiction & ATS Compliant",
      description: "Adheres perfectly to standard hiring layout margins and avoids complex, unreadable graphics that get rejected by parsing engines.",
      icon: ShieldCheck,
      color: "bg-emerald-50 dark:bg-emerald-950/20 text-emerald-700 dark:text-emerald-400"
    },
    {
      title: "Canva-like Theme Engine",
      description: "Instantly cycle through high-fidelity template designs. Control typography scales, margins, and custom accent hex codes in a single click.",
      icon: Layers,
      color: "bg-indigo-50 dark:bg-indigo-950/20 text-indigo-700 dark:text-indigo-400"
    }
  ];

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 font-sans transition-colors duration-300 relative overflow-hidden flex flex-col justify-between">
      {/* Decorative ambient blobs */}
      <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] rounded-full bg-teal-500/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] rounded-full bg-indigo-500/5 blur-[150px] pointer-events-none" />

      {/* Header bar */}
      <header className="w-full max-w-7xl mx-auto px-6 py-4 flex items-center justify-between z-10 select-none">
        <div className="flex items-center gap-1.5 font-bold text-lg text-zinc-900 dark:text-zinc-50">
          <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-teal-700 text-white font-extrabold text-sm shadow-md shadow-teal-700/20">L</span>
          <span>Libre<span className="text-teal-700 dark:text-teal-400">CV</span></span>
        </div>

        <div className="flex items-center gap-4">
          <Link 
            href="/builder" 
            className="text-xs font-bold text-teal-700 dark:text-teal-400 hover:underline"
          >
            Open Sandboxed Builder
          </Link>
          <Link 
            href="/builder" 
            className="text-xs font-bold px-4 py-2 bg-teal-700 hover:bg-teal-800 text-white rounded-lg transition-all shadow-md shadow-teal-700/10 cursor-pointer"
          >
            Create Resume Free
          </Link>
        </div>
      </header>

      {/* Hero section */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-6 py-12 md:py-20 z-10 flex flex-col items-center text-center gap-12">
        
        {/* Intro badges */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-teal-50/50 dark:bg-teal-950/20 border border-teal-100/60 dark:border-teal-900/30 text-teal-800 dark:text-teal-400 text-xs font-bold shadow-xs animate-fade-in">
          <Sparkles className="w-3.5 h-3.5 text-amber-500 fill-amber-500 animate-pulse" />
          <span>The Next-Gen, Interactive Resume Builder</span>
        </div>

        {/* Hero Title */}
        <div className="space-y-4 max-w-3xl">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-tight text-zinc-950 dark:text-zinc-50">
            Build Resumes with <span className="bg-gradient-to-r from-teal-600 to-indigo-600 bg-clip-text text-transparent">Notion simplicity</span> and Canva power.
          </h1>
          <p className="text-base md:text-lg leading-relaxed text-zinc-500 dark:text-zinc-400 max-w-2xl mx-auto">
            LibreCV is the open-source resume creator built for every job seeker. Refine accomplishments with metrics, switch gorgeous A4 print layouts instantly, and stand out in minutes.
          </p>
        </div>

        {/* Action Button */}
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <Link
            href="/builder"
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 bg-teal-700 hover:bg-teal-800 text-white font-extrabold text-sm rounded-xl shadow-lg shadow-teal-700/20 transition-all group cursor-pointer"
          >
            <span>Launch Editor</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
          <a
            href="https://github.com/librecv/librecv"
            target="_blank"
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 bg-white hover:bg-zinc-100 dark:bg-zinc-900 dark:hover:bg-zinc-800 border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 font-bold text-sm rounded-xl transition-all cursor-pointer"
          >
            Star on GitHub
            <span className="flex items-center gap-0.5 text-amber-500">
              <Star className="w-3.5 h-3.5 fill-current" />
              <span>1.2k</span>
            </span>
          </a>
        </div>

        {/* Dynamic features block grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full mt-8">
          {features.map((feat, index) => {
            const Icon = feat.icon;
            const isHovered = hoveredFeature === index;
            return (
              <div
                key={index}
                onMouseEnter={() => setHoveredFeature(index)}
                onMouseLeave={() => setHoveredFeature(null)}
                className={`p-6 rounded-2xl border text-left transition-all duration-300 relative select-none
                  ${isHovered 
                    ? "border-teal-700/40 bg-white dark:bg-zinc-900 shadow-xl scale-[1.02]" 
                    : "border-zinc-200/60 dark:border-zinc-800 bg-white/60 dark:bg-zinc-900/30 shadow-xs"}`}
              >
                <div className={`p-2.5 rounded-xl w-10 h-10 flex items-center justify-center ${feat.color} mb-4 font-bold`}>
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-sm font-bold text-zinc-900 dark:text-zinc-100 mb-2">{feat.title}</h3>
                <p className="text-xs text-zinc-500 leading-relaxed dark:text-zinc-400">{feat.description}</p>
              </div>
            );
          })}
        </div>

        {/* Sectors Showcase */}
        <div className="w-full pt-12 border-t border-zinc-200/50 dark:border-zinc-900/50 space-y-6">
          <div className="space-y-1">
            <h2 className="text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400">100% Industry Agnostic</h2>
            <p className="text-lg font-bold text-zinc-800 dark:text-zinc-200">Built for agricultural experts, builders, healthcare providers, and programmers alike.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full">
            {targetSectors.map((sector, index) => {
              const Icon = sector.icon;
              return (
                <div key={index} className="p-4 rounded-xl bg-zinc-100/50 dark:bg-zinc-900/40 border border-zinc-200/20 dark:border-zinc-850 text-left flex gap-3.5 items-start">
                  <div className="p-2 rounded-lg bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 shrink-0 text-zinc-700 dark:text-zinc-300">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-zinc-800 dark:text-zinc-200">{sector.name}</h4>
                    <p className="text-[11px] text-zinc-400 dark:text-zinc-500 mt-1 leading-relaxed">{sector.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </main>

      {/* Footer bar */}
      <footer className="w-full border-t border-zinc-250/20 dark:border-zinc-900/80 bg-white dark:bg-zinc-900 py-6 text-center select-none z-10 no-print">
        <p className="text-[11px] text-zinc-400 font-medium">
          LibreCV © {new Date().getFullYear()} — Made with love by the community. Fully open-source and GDPR compliant.
        </p>
      </footer>
    </div>
  );
}
