"use client";

import React, { useState } from "react";
import { useResumeStore } from "@/store/resumeStore";
import { CustomSectionItem } from "@/lib/types";
import { Plus, Trash2, ChevronDown, ChevronUp, Sparkles } from "lucide-react";

export default function CustomSectionsEditor() {
  const { 
    resume, 
    addCustomSection, 
    removeCustomSection,
    addCustomItem,
    updateCustomItem,
    removeCustomItem,
    activeItemId,
    setActiveItemId
  } = useResumeStore();
  
  const customSections = resume.content.customSections || [];
  const [newSectionTitle, setNewSectionTitle] = useState("");

  const handleCreateSection = (e: React.FormEvent) => {
    e.preventDefault();
    const title = newSectionTitle.trim();
    if (!title) return;
    addCustomSection(title);
    setNewSectionTitle("");
  };

  const handleItemChange = (sectionId: string, itemId: string, field: keyof CustomSectionItem, value: string) => {
    updateCustomItem(sectionId, itemId, { [field]: value });
  };

  return (
    <div className="space-y-8 animate-slide-up">
      <div>
        <h2 className="text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">Custom Sections</h2>
        <p className="text-xs text-zinc-500 mt-1">Create bespoke sections such as Certifications, Publications, Volunteering, or Awards.</p>
      </div>

      {/* Form to create a new custom section */}
      <form onSubmit={handleCreateSection} className="flex gap-2 p-4 border border-zinc-150 dark:border-zinc-800/80 rounded-xl bg-zinc-50/30 dark:bg-zinc-950/20">
        <input
          type="text"
          value={newSectionTitle}
          onChange={(e) => setNewSectionTitle(e.target.value)}
          placeholder="New Section Name (e.g. Awards, Publications)"
          className="flex-1 bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-lg px-3.5 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-teal-600 focus:border-teal-650 text-zinc-900 dark:text-zinc-150 transition-all"
        />
        <button
          type="submit"
          disabled={!newSectionTitle.trim()}
          className="flex items-center gap-1 text-xs font-bold text-white bg-teal-700 hover:bg-teal-800 disabled:opacity-50 transition-colors px-4 py-1.5 rounded-lg cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          Create Section
        </button>
      </form>

      {customSections.length === 0 ? (
        <div className="text-center py-10 border border-dashed border-zinc-200 dark:border-zinc-800 rounded-xl">
          <p className="text-sm text-zinc-500">No custom sections created yet.</p>
        </div>
      ) : (
        <div className="space-y-6">
          {customSections.map((sec) => (
            <div key={sec.id} className="border border-zinc-200 dark:border-zinc-800 rounded-xl bg-white dark:bg-zinc-950 p-4 space-y-4">
              <div className="flex justify-between items-center pb-3 border-b border-zinc-100 dark:border-zinc-800/60">
                <h3 className="text-sm font-bold text-zinc-800 dark:text-zinc-200">{sec.title}</h3>
                <div className="flex gap-2">
                  <button
                    onClick={() => addCustomItem(sec.id)}
                    className="flex items-center gap-1 text-[10px] font-bold text-teal-700 hover:text-teal-800 transition-colors bg-teal-50 dark:bg-teal-950/40 border border-teal-200/50 dark:border-teal-900/30 px-2 py-1 rounded-lg cursor-pointer"
                  >
                    <Plus className="w-3 h-3" />
                    Add Item
                  </button>
                  <button
                    onClick={() => {
                      if (confirm(`Are you sure you want to remove the entire "${sec.title}" section?`)) {
                        removeCustomSection(sec.id);
                      }
                    }}
                    className="p-1 text-zinc-400 hover:text-red-500 rounded-lg transition-colors cursor-pointer"
                    title={`Delete ${sec.title}`}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {sec.items.length === 0 ? (
                <p className="text-xs text-zinc-500 text-center py-4">No items added to this section yet.</p>
              ) : (
                <div className="space-y-3">
                  {sec.items.map((item) => {
                    const isExpanded = activeItemId === item.id;
                    return (
                      <div 
                        key={item.id} 
                        className={`border rounded-lg transition-all ${isExpanded ? "border-teal-650/40 bg-zinc-50/20 dark:bg-zinc-950/20 shadow-xs" : "border-zinc-200 dark:border-zinc-800/60 bg-white dark:bg-zinc-950"}`}
                      >
                        {/* Header preview row */}
                        <div 
                          onClick={() => setActiveItemId(isExpanded ? null : item.id)}
                          className="flex items-center justify-between p-2.5 cursor-pointer select-none"
                        >
                          <div className="flex-1 min-w-0 pr-4">
                            <h4 className="text-xs font-bold text-zinc-800 dark:text-zinc-250 truncate">
                              {item.title || "Untitled Item"}
                            </h4>
                            <p className="text-[10px] text-zinc-500 truncate">
                              {item.subtitle || ""} {item.date ? `• ${item.date}` : ""}
                            </p>
                          </div>
                          <div className="flex items-center gap-2">
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                if (confirm("Are you sure you want to remove this item?")) {
                                  removeCustomItem(sec.id, item.id);
                                }
                              }}
                              className="p-1 text-zinc-400 hover:text-red-500 rounded-lg transition-colors cursor-pointer"
                              title="Delete item"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                            <div className="text-zinc-400">
                              {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                            </div>
                          </div>
                        </div>

                        {/* Detailed Edit form */}
                        {isExpanded && (
                          <div className="p-3 border-t border-zinc-150 dark:border-zinc-800/60 grid grid-cols-1 md:grid-cols-2 gap-3 animate-fade-in">
                            <div className="flex flex-col gap-1">
                              <label className="text-[9px] font-bold uppercase tracking-wider text-zinc-400">Title / Award / Subject</label>
                              <input
                                type="text"
                                value={item.title}
                                onChange={(e) => handleItemChange(sec.id, item.id, "title", e.target.value)}
                                placeholder="e.g. Certified Crop Adviser (CCA)"
                                className="w-full bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-lg px-2.5 py-1 text-xs focus:outline-none focus:ring-1 focus:ring-teal-600 focus:border-teal-650 text-zinc-900 dark:text-zinc-150 transition-all"
                              />
                            </div>

                            <div className="flex flex-col gap-1">
                              <label className="text-[9px] font-bold uppercase tracking-wider text-zinc-400">Subtitle / Issuing Org</label>
                              <input
                                type="text"
                                value={item.subtitle}
                                onChange={(e) => handleItemChange(sec.id, item.id, "subtitle", e.target.value)}
                                placeholder="e.g. American Society of Agronomy"
                                className="w-full bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-lg px-2.5 py-1 text-xs focus:outline-none focus:ring-1 focus:ring-teal-600 focus:border-teal-650 text-zinc-900 dark:text-zinc-150 transition-all"
                              />
                            </div>

                            <div className="flex flex-col gap-1">
                              <label className="text-[9px] font-bold uppercase tracking-wider text-zinc-400">Date / Year</label>
                              <input
                                type="text"
                                value={item.date}
                                onChange={(e) => handleItemChange(sec.id, item.id, "date", e.target.value)}
                                placeholder="e.g. 2021"
                                className="w-full bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-lg px-2.5 py-1 text-xs focus:outline-none focus:ring-1 focus:ring-teal-600 focus:border-teal-650 text-zinc-900 dark:text-zinc-150 transition-all"
                              />
                            </div>

                            <div className="md:col-span-2 flex flex-col gap-1">
                              <label className="text-[9px] font-bold uppercase tracking-wider text-zinc-400">Description / Details</label>
                              <textarea
                                value={item.description}
                                onChange={(e) => handleItemChange(sec.id, item.id, "description", e.target.value)}
                                rows={3}
                                placeholder="Details, links, metrics, or license numbers..."
                                className="w-full bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-lg px-2.5 py-1 text-xs focus:outline-none focus:ring-1 focus:ring-teal-600 focus:border-teal-650 text-zinc-900 dark:text-zinc-150 transition-all leading-relaxed resize-y"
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
          ))}
        </div>
      )}
    </div>
  );
}
