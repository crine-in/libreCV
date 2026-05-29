"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { FiSun, FiMoon } from "react-icons/fi";

export default function Navbar() {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const isDark =
      document.documentElement.classList.contains("dark") ||
      localStorage.getItem("theme") === "dark" ||
      (!("theme" in localStorage) &&
        window.matchMedia("(prefers-color-scheme: dark)").matches);

    if (isDark) {
      setTheme("dark");
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      setTheme("light");
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, []);

  const toggleTheme = () => {
    if (theme === "dark") {
      setTheme("light");
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    } else {
      setTheme("dark");
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    }
  };

  return (
    <header className="sticky top-0 w-full border-b border-zinc-200/80 dark:border-zinc-900/60 bg-white/70 dark:bg-black/75 backdrop-blur-lg z-50 select-none transition-all duration-300 rounded-none">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        
        {/* Left Branding Logo - Refined corporate SVG Icon */}
        <Link
          href="/"
          className="flex items-center gap-2.5 font-sans font-bold text-sm tracking-wider text-zinc-900 dark:text-white cursor-pointer select-none hover:opacity-95 transition-opacity"
        >
          {mounted ? (
            <img 
              src={theme === "dark" ? "/icon-dark.svg" : "/icon-light.svg"} 
              className="w-7 h-7 object-contain select-none" 
              alt="LibreCV Logo" 
            />
          ) : (
            <div className="w-7 h-7 bg-zinc-200 dark:bg-zinc-800 animate-pulse rounded-none" />
          )}
          <span>
            Libre<span className="text-zinc-400 dark:text-zinc-500 font-light">CV</span>
          </span>
        </Link>

        {/* Right Controls & Call-to-Actions */}
        <div className="flex items-center gap-6">
          {/* Interactive Controls & CTA */}
          <div className="flex items-center gap-4">
            
            {/* Theme Toggle Button */}
            {mounted && (
              <button
                onClick={toggleTheme}
                className="p-2 rounded-none bg-zinc-50/50 dark:bg-zinc-950/50 border border-zinc-200/80 dark:border-zinc-800/80 backdrop-blur-md text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900 hover:text-zinc-950 dark:hover:text-white hover:scale-105 active:scale-95 transition-all cursor-pointer"
                title={`Switch to ${theme === "light" ? "Dark" : "Light"} Mode`}
                aria-label="Toggle Theme Mode"
              >
                {theme === "light" ? (
                  <FiMoon className="w-4 h-4 transition-transform duration-300 hover:rotate-12" />
                ) : (
                  <FiSun className="w-4 h-4 transition-transform duration-300 hover:rotate-45" />
                )}
              </button>
            )}

            <Link
              href="/builder"
              className="text-xs font-sans font-semibold tracking-wide text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white transition-all cursor-pointer"
            >
              Sandbox
            </Link>

            <Link
              href="/builder"
              className="text-xs font-sans font-bold tracking-wider px-4 py-2 bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 rounded-none border border-zinc-950 dark:border-white hover:bg-white hover:text-zinc-950 dark:hover:bg-zinc-950 dark:hover:text-white transition-all shadow-[0_0_15px_rgba(255,255,255,0.05)] active:scale-95 cursor-pointer"
            >
              Launch Editor
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
