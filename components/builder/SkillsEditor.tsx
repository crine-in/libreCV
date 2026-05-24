"use client";

import React, { useState } from "react";
import { useResumeStore } from "@/store/resumeStore";
import { SkillCategory } from "@/lib/types";
import { Plus, Trash2, ChevronDown, ChevronUp, X, Sparkles } from "lucide-react";

export default function SkillsEditor() {
  const { 
    resume, 
    addSkillCategory, 
    updateSkillCategory, 
    updateSkillItems, 
    removeSkillCategory,
    activeItemId,
    setActiveItemId,
    setAIGuidance
  } = useResumeStore();
  
  const skills = resume.content.skills || [];
  const [skillInputs, setSkillInputs] = useState<{ [catId: string]: string }>({});

  const handleCategoryChange = (id: string, value: string) => {
    updateSkillCategory(id, value);
  };

  const handleAddSkill = (catId: string) => {
    const input = skillInputs[catId]?.trim();
    if (!input) return;

    const currentCat = skills.find(item => item.id === catId);
    if (!currentCat) return;

    const currentItems = currentCat.items || [];
    if (!currentItems.includes(input)) {
      updateSkillItems(catId, [...currentItems, input]);
    }

    setSkillInputs(prev => ({ ...prev, [catId]: "" }));
  };

  const handleRemoveSkill = (catId: string, skill: string) => {
    const currentCat = skills.find(item => item.id === catId);
    if (!currentCat) return;

    const currentItems = currentCat.items || [];
    updateSkillItems(catId, currentItems.filter(s => s !== skill));
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>, catId: string) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleAddSkill(catId);
    }
  };

  const handleAskAI = (cat: SkillCategory) => {
    setAIGuidance({
      id: `ai-${Date.now()}`,
      sectionId: "skills",
      itemId: cat.id,
      message: `I see you are building a skills category for "${cat.category || "your area of expertise"}". Let's optimize it for ATS screeners and matching keywords! What is your specific industry, or what key certifications/technologies do you wish to feature?`,
      suggestions: [
        "Include industry keywords (e.g. crop scheduling, React, GDPR compliance)",
        "Sort skills by level of expertise",
        "Add standard acronyms (e.g. API, SQL, IPM, ISO)"
      ],
      loading: false
    });
  };

  return (
    <div className="space-y-6 animate-slide-up">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">Skills & Competencies</h2>
          <p className="text-xs text-zinc-500 mt-1">Group your expertise into logical categories (e.g., Tools, Soft Skills, Machinery).</p>
        </div>
        <button
          onClick={addSkillCategory}
          className="flex items-center gap-1 text-xs font-bold text-white bg-teal-700 hover:bg-teal-800 transition-colors px-3 py-1.5 rounded-lg cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          Add Category
        </button>
      </div>

      {skills.length === 0 ? (
        <div className="text-center py-10 border border-dashed border-zinc-200 dark:border-zinc-800 rounded-xl">
          <p className="text-sm text-zinc-500">No skill categories added yet.</p>
          <button
            onClick={addSkillCategory}
            className="text-xs font-bold text-teal-700 hover:underline mt-2"
          >
            Click here to add your first category
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {skills.map((item) => {
            const isExpanded = activeItemId === item.id;
            return (
              <div 
                key={item.id} 
                className={`border rounded-xl transition-all ${isExpanded ? "border-teal-650/40 bg-zinc-50/20 dark:bg-zinc-950/20 shadow-xs" : "border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950"}`}
              >
                {/* Header preview row */}
                <div 
                  onClick={() => setActiveItemId(isExpanded ? null : item.id)}
                  className="flex items-center justify-between p-3.5 cursor-pointer select-none"
                >
                  <div className="flex-1 min-w-0 pr-4">
                    <h3 className="text-sm font-bold text-zinc-800 dark:text-zinc-250 truncate">
                      {item.category || "Untitled Category"}
                    </h3>
                    {item.items && item.items.length > 0 && (
                      <p className="text-xs text-zinc-500 truncate mt-0.5">
                        {item.items.join(", ")}
                      </p>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        if (confirm("Are you sure you want to remove this skill category?")) {
                          removeSkillCategory(item.id);
                        }
                      }}
                      className="p-1.5 text-zinc-400 hover:text-red-500 rounded-lg transition-colors cursor-pointer"
                      title="Delete category"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                    <div className="text-zinc-400">
                      {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </div>
                  </div>
                </div>

                {/* Detailed Edit form */}
                {isExpanded && (
                  <div className="p-4 border-t border-zinc-150 dark:border-zinc-800/60 flex flex-col gap-4 animate-fade-in">
                    <div className="flex flex-col gap-1">
                      <div className="flex justify-between items-center">
                        <label className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">Category Name</label>
                        <button
                          type="button"
                          onClick={() => handleAskAI(item)}
                          className="flex items-center gap-1 text-[9px] font-bold text-teal-700 hover:text-teal-800 transition-colors bg-teal-50 dark:bg-teal-950/40 border border-teal-200/50 dark:border-teal-900/30 px-2 py-0.5 rounded-full cursor-pointer"
                        >
                          <Sparkles className="w-2.5 h-2.5 text-amber-500" />
                          Optimize Category Skills
                        </button>
                      </div>
                      <input
                        type="text"
                        value={item.category}
                        onChange={(e) => handleCategoryChange(item.id, e.target.value)}
                        placeholder="e.g. Hard Skills, Agronomy, Programming Languages"
                        className="w-full bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-teal-600 focus:border-teal-650 text-zinc-900 dark:text-zinc-150 transition-all"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">Skills list</label>
                      
                      {/* Skills list tags */}
                      <div className="flex flex-wrap gap-1.5 mb-1.5">
                        {item.items && item.items.map((skill) => (
                          <span 
                            key={skill} 
                            className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-0.8 rounded-md bg-teal-50 dark:bg-teal-950/40 text-teal-850 dark:text-teal-300 border border-teal-200/50 dark:border-teal-900/30"
                          >
                            {skill}
                            <button
                              type="button"
                              onClick={() => handleRemoveSkill(item.id, skill)}
                              className="text-teal-650 dark:text-teal-400 hover:text-teal-850 cursor-pointer"
                            >
                              <X className="w-3 h-3" />
                            </button>
                          </span>
                        ))}
                      </div>

                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={skillInputs[item.id] || ""}
                          onChange={(e) => setSkillInputs(prev => ({ ...prev, [item.id]: e.target.value }))}
                          onKeyDown={(e) => handleKeyPress(e, item.id)}
                          placeholder="Type a skill (e.g. Next.js, Soil Sampling, Spanish) and press Enter"
                          className="flex-1 bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-lg px-3 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-teal-600 focus:border-teal-650 text-zinc-900 dark:text-zinc-150 transition-all"
                        />
                        <button
                          type="button"
                          onClick={() => handleAddSkill(item.id)}
                          className="bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-700 dark:text-zinc-300 px-3 py-1 text-xs font-semibold rounded-lg border border-zinc-250 dark:border-zinc-700/60 cursor-pointer"
                        >
                          Add
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
