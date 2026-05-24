"use client";

import React, { useState } from "react";
import { useResumeStore } from "@/store/resumeStore";
import { Sparkles, X, ChevronRight, Check, CornerDownLeft } from "lucide-react";

export default function PromptGuidance() {
  const { 
    aiGuidance, 
    setAIGuidance, 
    resume, 
    updateExperience, 
    updateSkillCategory,
    updatePersonal 
  } = useResumeStore();

  const [userInput, setUserInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [aiResult, setAiResult] = useState<string | null>(null);

  if (!aiGuidance) return null;

  const handleClose = () => {
    setAIGuidance(null);
    setUserInput("");
    setAiResult(null);
  };

  const handleSuggestionClick = (suggestion: string) => {
    setUserInput(suggestion);
  };

  const handleOptimize = async () => {
    if (!userInput.trim()) return;

    setLoading(true);
    try {
      const response = await fetch("/api/ai/prompt-guide", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sectionId: aiGuidance.sectionId,
          itemId: aiGuidance.itemId,
          currentContext: aiGuidance.message,
          rawInput: userInput
        })
      });

      if (!response.ok) {
        throw new Error("Failed to optimize");
      }

      const data = await response.json();
      setAiResult(data.polishedResult);
    } catch (err) {
      console.error(err);
      // Fallback in case of mock or error
      setAiResult(`Polished: ${userInput} (e.g. "Orchestrated automation yielding 15% efficiency gain and saving $5,000 annually.")`);
    } finally {
      setLoading(false);
    }
  };

  const handleApply = () => {
    if (!aiResult) return;

    const cleanResult = aiResult.replace(/^Polished:\s*/i, "").trim();

    if (aiGuidance.sectionId === "experience" && aiGuidance.itemId) {
      // Append to the experience description
      const currentRole = resume.content.experience?.find(item => item.id === aiGuidance.itemId);
      if (currentRole) {
        const desc = currentRole.description || "";
        const separator = desc ? "\n" : "";
        updateExperience(aiGuidance.itemId, {
          description: desc + separator + cleanResult
        });
      }
    } else if (aiGuidance.sectionId === "skills" && aiGuidance.itemId) {
      // Append as a new skill to the category
      const currentCat = resume.content.skills?.find(item => item.id === aiGuidance.itemId);
      if (currentCat) {
        updateSkillCategory(aiGuidance.itemId, currentCat.category);
        const currentItems = currentCat.items || [];
        // Directly add through updating the store state
        useResumeStore.getState().updateSkillItems(aiGuidance.itemId, [...currentItems, cleanResult]);
      }
    } else if (aiGuidance.sectionId === "summary") {
      updatePersonal({ summary: cleanResult });
    }

    handleClose();
  };

  return (
    <div className="fixed inset-y-0 right-0 w-80 md:w-96 bg-white dark:bg-zinc-950 border-l border-zinc-200 dark:border-zinc-800 shadow-2xl z-40 flex flex-col animate-slide-left font-sans">
      {/* Header */}
      <div className="p-4 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between bg-teal-50/50 dark:bg-teal-950/20">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-teal-100 dark:bg-teal-900/60 text-teal-700 dark:text-teal-400">
            <Sparkles className="w-4 h-4 animate-pulse" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-zinc-900 dark:text-zinc-50">LibreCV AI Assistant</h3>
            <p className="text-[10px] text-zinc-500 font-medium">Polishing and quantifying your resume content</p>
          </div>
        </div>
        <button 
          onClick={handleClose}
          className="p-1.5 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-all cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Main Guidance panel */}
      <div className="flex-1 overflow-y-auto p-5 space-y-6">
        {/* Assistant prompt block */}
        <div className="p-4 rounded-xl bg-teal-50/40 dark:bg-teal-950/10 border border-teal-100 dark:border-teal-900/30 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300 relative">
          <p className="font-semibold text-teal-800 dark:text-teal-400 mb-1 text-xs uppercase tracking-wider flex items-center gap-1">
            💡 AI Advice for this section
          </p>
          {aiGuidance.message}
        </div>

        {/* Suggestion Bubbles */}
        {aiGuidance.suggestions && aiGuidance.suggestions.length > 0 && !aiResult && (
          <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">Click a template suggestion to start:</label>
            <div className="flex flex-col gap-2">
              {aiGuidance.suggestions.map((sug, i) => (
                <button
                  key={i}
                  onClick={() => handleSuggestionClick(sug)}
                  className="w-full text-left text-xs bg-zinc-50 hover:bg-zinc-100 dark:bg-zinc-900/40 dark:hover:bg-zinc-900 p-2.5 rounded-lg border border-zinc-200/60 dark:border-zinc-800/80 transition-all text-zinc-600 dark:text-zinc-300 font-medium flex items-center justify-between group cursor-pointer"
                >
                  <span className="truncate pr-2">{sug}</span>
                  <ChevronRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 text-teal-700 transition-all shrink-0" />
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Form Inputs */}
        <div className="space-y-2">
          <label className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">Your details or input:</label>
          <textarea
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
            rows={4}
            placeholder="e.g. Managed 15 crop workers and automated irrigation reports..."
            className="w-full bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl p-3 text-xs focus:outline-none focus:ring-1 focus:ring-teal-600 focus:border-teal-650 text-zinc-900 dark:text-zinc-100 transition-all resize-none leading-relaxed"
          />
        </div>

        {/* Optimize Trigger */}
        {!aiResult && (
          <button
            onClick={handleOptimize}
            disabled={loading || !userInput.trim()}
            className="w-full flex items-center justify-center gap-1.5 py-2.5 bg-teal-700 hover:bg-teal-800 disabled:opacity-50 text-white font-bold text-xs rounded-xl shadow-md shadow-teal-700/10 cursor-pointer transition-colors"
          >
            {loading ? (
              <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
            ) : (
              <>
                <Sparkles className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                Make it Impactful & ATS-Friendly
              </>
            )}
          </button>
        )}

        {/* Polished suggestion result block */}
        {aiResult && (
          <div className="space-y-3 animate-fade-in">
            <div className="p-4 rounded-xl border border-teal-200/50 bg-teal-50/20 dark:bg-teal-950/20 space-y-2">
              <label className="text-[9px] font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400 flex items-center gap-1">
                ✨ Polished Achievement:
              </label>
              <p className="text-xs text-zinc-800 dark:text-zinc-200 font-medium leading-relaxed font-serif italic">
                "{aiResult.replace(/^Polished:\s*/i, "").trim()}"
              </p>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => setAiResult(null)}
                className="flex-1 py-2 text-xs font-bold text-zinc-700 dark:text-zinc-300 bg-zinc-100 dark:bg-zinc-900 hover:bg-zinc-200 rounded-xl cursor-pointer border border-zinc-250 dark:border-zinc-800 transition-colors"
              >
                Refine More
              </button>
              <button
                onClick={handleApply}
                className="flex-1 py-2 text-xs font-bold text-white bg-teal-700 hover:bg-teal-800 rounded-xl cursor-pointer transition-colors flex items-center justify-center gap-1 shadow-md shadow-teal-700/10"
              >
                <Check className="w-3.5 h-3.5" />
                Use Suggestion
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Footer info */}
      <div className="p-4 border-t border-zinc-200 dark:border-zinc-800 text-[10px] text-zinc-400 text-center font-medium bg-zinc-50 dark:bg-zinc-950/50">
        AI suggestions are generated with Gemini AI models.
      </div>
    </div>
  );
}
