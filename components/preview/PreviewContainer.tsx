"use client";

import React from "react";
import { useResumeStore } from "@/store/resumeStore";
import MinimalTemplate from "./MinimalTemplate";
import DeveloperTemplate from "./DeveloperTemplate";
import CorporateTemplate from "./CorporateTemplate";
import CreativeTemplate from "./CreativeTemplate";
import StartupTemplate from "./StartupTemplate";

export default function PreviewContainer() {
  const { resume, activeSection, setActiveSection } = useResumeStore();
  const { templateSlug, themeConfig } = resume;

  // Font-family mapping
  const getFontClass = () => {
    switch (themeConfig.fontFamily) {
      case "serif":
        return "font-serif tracking-normal";
      case "mono":
        return "font-mono tracking-tight";
      case "system":
        return "font-sans tracking-normal";
      default:
        return "font-sans tracking-normal"; // "sans"
    }
  };

  // Font-size mapping
  const getFontSizeClass = () => {
    switch (themeConfig.fontSize) {
      case "small":
        return "text-[12px]";
      case "large":
        return "text-[16px]";
      default:
        return "text-[14px]"; // "medium"
    }
  };

  // Layout-spacing mapping (margins & paddings)
  const getSpacingClass = () => {
    switch (themeConfig.layoutSpacing) {
      case "compact":
        return "p-8 space-y-4 gap-y-4";
      case "loose":
        return "p-16 space-y-8 gap-y-8";
      default:
        return "p-12 space-y-6 gap-y-6"; // "normal"
    }
  };

  // Custom click-handler to navigate to that section in the editor when clicking on the preview!
  // This makes the preview AS INTERACTIVE AS CANVA AND NOTION! Very high quality!
  const renderTemplate = () => {
    const props = {
      resume,
      activeSection,
      onSectionClick: (sectionKey: string) => setActiveSection(sectionKey)
    };

    switch (templateSlug) {
      case "developer":
        return <DeveloperTemplate {...props} />;
      case "corporate":
        return <CorporateTemplate {...props} />;
      case "creative":
        return <CreativeTemplate {...props} />;
      case "startup":
        return <StartupTemplate {...props} />;
      default:
        return <MinimalTemplate {...props} />; // "minimal"
    }
  };

  return (
    <div className="flex flex-col items-center justify-start overflow-y-auto h-full w-full bg-zinc-100 dark:bg-zinc-900/40 p-4 sm:p-8 no-print">
      {/* Dynamic Paper preview container */}
      <div
        id="resume-preview-root"
        className={`a4-page preview-shadow bg-white text-zinc-800 transition-all duration-300 relative border border-zinc-200/50 dark:border-zinc-800/10 rounded-sm print-container
          ${getFontClass()} 
          ${getFontSizeClass()} 
          ${getSpacingClass()}
        `}
        style={{
          color: themeConfig.textColor,
          borderTop: `6px solid ${themeConfig.primaryColor}`
        }}
      >
        {renderTemplate()}
      </div>
    </div>
  );
}
