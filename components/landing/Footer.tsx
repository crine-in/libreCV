"use client";

import React from "react";
import Link from "next/link";
import { FiGithub, FiTwitter, FiHeart } from "react-icons/fi";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-zinc-200 dark:border-zinc-900 bg-zinc-50 dark:bg-black/95 text-zinc-600 dark:text-zinc-400 transition-colors duration-300 relative z-10 no-print rounded-none">

      {/* Outer grid boundary line */}
      <div className="absolute top-0 left-12 right-12 h-[1px] bg-dashed border-t border-dashed border-zinc-200/50 dark:border-zinc-800/40 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-4 gap-10">

        {/* Column 1: Brand details */}
        <div className="space-y-4 md:col-span-1">
          <Link
            href="/"
            className="flex items-center gap-2 font-sans font-bold text-sm tracking-wider text-zinc-900 dark:text-white cursor-pointer select-none"
          >
            <span className="flex items-center justify-center w-7 h-7 rounded-none bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 border border-zinc-950 dark:border-white font-sans font-black text-sm">
              L
            </span>
            <span>
              Libre<span className="text-zinc-400 dark:text-zinc-500 font-light">CV</span>
            </span>
          </Link>
          <p className="text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
            A visual, open-source workspace for crafting recruiter-approved resumes. Completely private, secure, and free.
          </p>
          <div className="flex items-center gap-3 pt-2">
            <a
              href="https://github.com/crine-in/librecv"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 border border-zinc-250 dark:border-zinc-800 hover:border-zinc-950 dark:hover:border-white hover:text-zinc-950 dark:hover:text-white transition-colors rounded-none bg-white dark:bg-zinc-950"
              title="GitHub Repository"
            >
              <FiGithub className="w-4 h-4" />
            </a>
            <a
              href="#"
              className="p-2 border border-zinc-250 dark:border-zinc-800 hover:border-zinc-950 dark:hover:border-white hover:text-zinc-950 dark:hover:text-white transition-colors rounded-none bg-white dark:bg-zinc-950"
              title="Twitter Community"
            >
              <FiTwitter className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Column 2: Product Capabilities */}
        <div className="space-y-4">
          <h4 className="text-xs font-bold text-zinc-900 dark:text-white tracking-wider">
            Capabilities
          </h4>
          <ul className="space-y-2.5 text-xs font-medium">
            <li>
              <Link
                href="/builder"
                className="hover:text-zinc-950 dark:hover:text-white transition-colors"
              >
                Visual Editor
              </Link>
            </li>
            <li>
              <Link
                href="/builder"
                className="hover:text-zinc-950 dark:hover:text-white transition-colors"
              >
                Writing Assistant
              </Link>
            </li>
            <li>
              <Link
                href="/builder"
                className="hover:text-zinc-950 dark:hover:text-white transition-colors"
              >
                Sector Presets
              </Link>
            </li>
            <li>
              <Link
                href="/builder"
                className="hover:text-zinc-950 dark:hover:text-white transition-colors"
              >
                Interactive Sandbox
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 3: Resources & Source */}
        <div className="space-y-4">
          <h4 className="text-xs font-bold text-zinc-900 dark:text-white tracking-wider">
            Project
          </h4>
          <ul className="space-y-2.5 text-xs font-medium">
            <li>
              <a
                href="https://github.com/crine-in/librecv"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-zinc-950 dark:hover:text-white transition-colors"
              >
                Open Source Repository
              </a>
            </li>
            <li>
              <a
                href="https://github.com/crine-in/librecv/issues"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-zinc-950 dark:hover:text-white transition-colors"
              >
                Submit Feedback
              </a>
            </li>
            <li>
              <a
                href="https://github.com/crine-in/librecv/blob/main/LICENSE"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-zinc-950 dark:hover:text-white transition-colors"
              >
                Software License
              </a>
            </li>
          </ul>
        </div>

        {/* Column 4: System Safeguards */}
        <div className="space-y-4">
          <h4 className="text-xs font-bold text-zinc-900 dark:text-white tracking-wider">
            Data Safety
          </h4>
          <ul className="space-y-2.5 text-xs font-medium">
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-emerald-500 rounded-none shrink-0" />
              <span>GDPR Compliant Workspace</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-emerald-500 rounded-none shrink-0" />
              <span>Secure Local-Only Storage</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-emerald-500 rounded-none shrink-0" />
              <span>Zero Account Required</span>
            </li>
          </ul>
        </div>

      </div>

      {/* Sub Footer copyright layer */}
      <div className="w-full border-t border-zinc-200 dark:border-zinc-900 py-6 bg-zinc-100 dark:bg-black/60 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] font-semibold tracking-wider text-zinc-400 dark:text-zinc-500">
          <span>
            LibreCV © {currentYear}
          </span>
          <span className="flex items-center gap-1.5">
            - by <Link href="https://www.crine.in" target="_blank" rel="noopener noreferrer" className="hover:text-zinc-950 dark:hover:text-white transition-colors">CRINE</Link>
          </span>
        </div>
      </div>

    </footer>
  );
}
