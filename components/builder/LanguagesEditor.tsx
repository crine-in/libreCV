"use client";

import React from "react";
import { useResumeStore } from "@/store/resumeStore";
import { LanguageItem } from "@/lib/types";
import { Plus, Trash2 } from "lucide-react";

export default function LanguagesEditor() {
  const { 
    resume, 
    addLanguage, 
    updateLanguage, 
    removeLanguage 
  } = useResumeStore();
  
  const languages = resume.content.languages || [];

  const handleItemChange = (index: number, field: keyof LanguageItem, value: string) => {
    updateLanguage(index, { [field]: value });
  };

  return (
    <div className="space-y-6 animate-slide-up">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">Languages</h2>
          <p className="text-xs text-zinc-500 mt-1">Add the languages you speak and your proficiency levels.</p>
        </div>
        <button
          onClick={addLanguage}
          className="flex items-center gap-1 text-xs font-bold text-white bg-teal-700 hover:bg-teal-800 transition-colors px-3 py-1.5 rounded-lg cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          Add Language
        </button>
      </div>

      {languages.length === 0 ? (
        <div className="text-center py-10 border border-dashed border-zinc-200 dark:border-zinc-800 rounded-xl">
          <p className="text-sm text-zinc-500">No languages added yet.</p>
          <button
            onClick={addLanguage}
            className="text-xs font-bold text-teal-700 hover:underline mt-2"
          >
            Click here to add your first language
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {languages.map((item, index) => (
            <div 
              key={index} 
              className="flex gap-4 items-center p-3.5 border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 rounded-xl"
            >
              <div className="flex-1 grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">Language</label>
                  <input
                    type="text"
                    value={item.name}
                    onChange={(e) => handleItemChange(index, "name", e.target.value)}
                    placeholder="e.g. Spanish, German"
                    className="w-full bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-teal-600 focus:border-teal-650 text-zinc-900 dark:text-zinc-150 transition-all"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">Proficiency / Fluency</label>
                  <select
                    value={item.proficiency}
                    onChange={(e) => handleItemChange(index, "proficiency", e.target.value)}
                    className="w-full bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-teal-600 focus:border-teal-650 text-zinc-900 dark:text-zinc-150 transition-all"
                  >
                    <option value="">Select proficiency...</option>
                    <option value="Native / Bilingual">Native / Bilingual</option>
                    <option value="Professional working">Professional working</option>
                    <option value="Full professional">Full professional</option>
                    <option value="Limited working">Limited working</option>
                    <option value="Elementary">Elementary</option>
                  </select>
                </div>
              </div>

              <button
                onClick={() => removeLanguage(index)}
                className="mt-5 p-2 text-zinc-400 hover:text-red-500 rounded-lg transition-colors cursor-pointer"
                title="Remove language"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
