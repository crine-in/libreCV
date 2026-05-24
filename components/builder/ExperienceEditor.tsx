"use client";

import React from "react";
import { useResumeStore } from "@/store/resumeStore";
import { ExperienceItem } from "@/lib/types";
import { Plus, Trash2, ChevronDown, ChevronUp, Sparkles } from "lucide-react";

export default function ExperienceEditor() {
  const { 
    resume, 
    addExperience, 
    updateExperience, 
    removeExperience,
    activeItemId,
    setActiveItemId,
    setAIGuidance
  } = useResumeStore();
  
  const experience = resume.content.experience || [];

  const handleItemChange = (id: string, field: keyof ExperienceItem, value: any) => {
    updateExperience(id, { [field]: value });
  };

  const handleAskAI = (item: ExperienceItem) => {
    // Open conversational AI prompter with custom prefilled context!
    setAIGuidance({
      id: `ai-${Date.now()}`,
      sectionId: "experience",
      itemId: item.id,
      message: `I notice your role at "${item.company || "your company"}" lists the following description: "${item.description || ""}". Let's quantify your impact! Tell me about the scale of the team you managed, or any metrics (e.g. costs saved, revenue increased, efficiency improved) that you accomplished in this role.`,
      suggestions: [
        "Reduced operating costs by 15%",
        "Managed a team of 10+ employees",
        "Increased process efficiency by 20%",
        "Optimized crop yield by 10%"
      ],
      loading: false
    });
  };

  return (
    <div className="space-y-6 animate-slide-up">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">Work Experience</h2>
          <p className="text-xs text-zinc-500 mt-1">List your roles chronologically, starting with the most recent.</p>
        </div>
        <button
          onClick={addExperience}
          className="flex items-center gap-1 text-xs font-bold text-white bg-teal-700 hover:bg-teal-800 transition-colors px-3 py-1.5 rounded-lg cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          Add Role
        </button>
      </div>

      {experience.length === 0 ? (
        <div className="text-center py-10 border border-dashed border-zinc-200 dark:border-zinc-800 rounded-xl">
          <p className="text-sm text-zinc-500">No work experience added yet.</p>
          <button
            onClick={addExperience}
            className="text-xs font-bold text-teal-700 hover:underline mt-2"
          >
            Click here to add your first role
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {experience.map((item) => {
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
                      {item.position || "Untitled Position"}
                    </h3>
                    <p className="text-xs text-zinc-500 truncate mt-0.5">
                      {item.company || "Company Name"} {item.startDate ? `• ${item.startDate}` : ""}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        if (confirm("Are you sure you want to remove this role?")) {
                          removeExperience(item.id);
                        }
                      }}
                      className="p-1.5 text-zinc-400 hover:text-red-500 rounded-lg transition-colors cursor-pointer"
                      title="Delete experience"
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
                  <div className="p-4 border-t border-zinc-150 dark:border-zinc-800/60 grid grid-cols-1 md:grid-cols-2 gap-4 animate-fade-in">
                    <div className="flex flex-col gap-1">
                      <label className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">Company Name</label>
                      <input
                        type="text"
                        value={item.company}
                        onChange={(e) => handleItemChange(item.id, "company", e.target.value)}
                        placeholder="e.g. Valley Green Farms"
                        className="w-full bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-teal-600 focus:border-teal-650 text-zinc-900 dark:text-zinc-150 transition-all"
                      />
                    </div>

                    <div className="flex flex-col gap-1">
                      <label className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">Role Title</label>
                      <input
                        type="text"
                        value={item.position}
                        onChange={(e) => handleItemChange(item.id, "position", e.target.value)}
                        placeholder="e.g. Lead Farm Operations Manager"
                        className="w-full bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-teal-600 focus:border-teal-650 text-zinc-900 dark:text-zinc-150 transition-all"
                      />
                    </div>

                    <div className="flex flex-col gap-1">
                      <label className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">Location</label>
                      <input
                        type="text"
                        value={item.location}
                        onChange={(e) => handleItemChange(item.id, "location", e.target.value)}
                        placeholder="e.g. Davis, CA"
                        className="w-full bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-teal-600 focus:border-teal-650 text-zinc-900 dark:text-zinc-150 transition-all"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div className="flex flex-col gap-1">
                        <label className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">Start Date</label>
                        <input
                          type="text"
                          value={item.startDate}
                          onChange={(e) => handleItemChange(item.id, "startDate", e.target.value)}
                          placeholder="YYYY-MM (e.g. 2022-03)"
                          className="w-full bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-teal-600 focus:border-teal-650 text-zinc-900 dark:text-zinc-150 transition-all"
                        />
                      </div>
                      <div className="flex flex-col gap-1">
                        <label className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">End Date</label>
                        <input
                          type="text"
                          value={item.endDate}
                          disabled={item.current}
                          onChange={(e) => handleItemChange(item.id, "endDate", e.target.value)}
                          placeholder="YYYY-MM or Present"
                          className="w-full bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-teal-600 focus:border-teal-650 text-zinc-900 dark:text-zinc-150 transition-all disabled:opacity-50"
                        />
                      </div>
                    </div>

                    <div className="md:col-span-2 flex items-center gap-2 mt-1">
                      <input
                        type="checkbox"
                        id={`current-${item.id}`}
                        checked={item.current}
                        onChange={(e) => {
                          handleItemChange(item.id, "current", e.target.checked);
                          if (e.target.checked) {
                            handleItemChange(item.id, "endDate", "Present");
                          }
                        }}
                        className="rounded border-zinc-300 text-teal-600 focus:ring-teal-500 h-4 w-4"
                      />
                      <label htmlFor={`current-${item.id}`} className="text-xs font-semibold text-zinc-600 select-none">I currently work here</label>
                    </div>

                    <div className="md:col-span-2 flex flex-col gap-1.5 mt-2">
                      <div className="flex justify-between items-center">
                        <label className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">Description & Highlights</label>
                        <button
                          onClick={() => handleAskAI(item)}
                          className="flex items-center gap-1 text-[10px] font-bold text-teal-700 hover:text-teal-800 transition-colors bg-teal-50 dark:bg-teal-950/40 border border-teal-200/50 dark:border-teal-900/30 px-2 py-0.8 rounded-full cursor-pointer hover:shadow-xs"
                        >
                          <Sparkles className="w-2.8 h-2.8 text-amber-500 fill-amber-500 animate-pulse" />
                          Polishing Bullet Points
                        </button>
                      </div>
                      <textarea
                        value={item.description}
                        onChange={(e) => handleItemChange(item.id, "description", e.target.value)}
                        rows={6}
                        placeholder="Detail your responsibilities and achievements. Tip: start each line with strong action verbs (e.g. Coordinated, Decreased, Optimized) and include hard metrics where possible..."
                        className="w-full bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-lg px-3 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-teal-600 focus:border-teal-650 text-zinc-900 dark:text-zinc-150 transition-all font-mono leading-relaxed resize-y"
                      />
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
