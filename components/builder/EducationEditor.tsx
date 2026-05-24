"use client";

import React from "react";
import { useResumeStore } from "@/store/resumeStore";
import { EducationItem } from "@/lib/types";
import { Plus, Trash2, ChevronDown, ChevronUp } from "lucide-react";

export default function EducationEditor() {
  const { 
    resume, 
    addEducation, 
    updateEducation, 
    removeEducation,
    activeItemId,
    setActiveItemId
  } = useResumeStore();
  
  const education = resume.content.education || [];

  const handleItemChange = (id: string, field: keyof EducationItem, value: any) => {
    updateEducation(id, { [field]: value });
  };

  return (
    <div className="space-y-6 animate-slide-up">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">Education & Credentials</h2>
          <p className="text-xs text-zinc-500 mt-1">List your academic degrees and educational certifications.</p>
        </div>
        <button
          onClick={addEducation}
          className="flex items-center gap-1 text-xs font-bold text-white bg-teal-700 hover:bg-teal-800 transition-colors px-3 py-1.5 rounded-lg cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          Add Education
        </button>
      </div>

      {education.length === 0 ? (
        <div className="text-center py-10 border border-dashed border-zinc-200 dark:border-zinc-800 rounded-xl">
          <p className="text-sm text-zinc-500">No educational credentials added yet.</p>
          <button
            onClick={addEducation}
            className="text-xs font-bold text-teal-700 hover:underline mt-2"
          >
            Click here to add your first degree
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {education.map((item) => {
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
                      {item.degree ? `${item.degree} in ${item.fieldOfStudy || "Field of Study"}` : "Untitled Degree"}
                    </h3>
                    <p className="text-xs text-zinc-500 truncate mt-0.5">
                      {item.institution || "Institution Name"} {item.startDate ? `• ${item.startDate}` : ""}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        if (confirm("Are you sure you want to remove this education block?")) {
                          removeEducation(item.id);
                        }
                      }}
                      className="p-1.5 text-zinc-400 hover:text-red-500 rounded-lg transition-colors cursor-pointer"
                      title="Delete education"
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
                      <label className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">Institution / University</label>
                      <input
                        type="text"
                        value={item.institution}
                        onChange={(e) => handleItemChange(item.id, "institution", e.target.value)}
                        placeholder="e.g. University of California, Davis"
                        className="w-full bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-teal-600 focus:border-teal-650 text-zinc-900 dark:text-zinc-150 transition-all"
                      />
                    </div>

                    <div className="flex flex-col gap-1">
                      <label className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">Degree / Qualification</label>
                      <input
                        type="text"
                        value={item.degree}
                        onChange={(e) => handleItemChange(item.id, "degree", e.target.value)}
                        placeholder="e.g. Bachelor of Science"
                        className="w-full bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-teal-600 focus:border-teal-650 text-zinc-900 dark:text-zinc-150 transition-all"
                      />
                    </div>

                    <div className="flex flex-col gap-1">
                      <label className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">Field of Study</label>
                      <input
                        type="text"
                        value={item.fieldOfStudy}
                        onChange={(e) => handleItemChange(item.id, "fieldOfStudy", e.target.value)}
                        placeholder="e.g. Agricultural Science"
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
                          placeholder="YYYY-MM (e.g. 2015-09)"
                          className="w-full bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-teal-600 focus:border-teal-650 text-zinc-900 dark:text-zinc-150 transition-all"
                        />
                      </div>
                      <div className="flex flex-col gap-1">
                        <label className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">End Date</label>
                        <input
                          type="text"
                          value={item.endDate}
                          onChange={(e) => handleItemChange(item.id, "endDate", e.target.value)}
                          placeholder="YYYY-MM (e.g. 2019-06)"
                          className="w-full bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-teal-600 focus:border-teal-650 text-zinc-900 dark:text-zinc-150 transition-all"
                        />
                      </div>
                    </div>

                    <div className="flex flex-col gap-1">
                      <label className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">GPA / Grades (Optional)</label>
                      <input
                        type="text"
                        value={item.gpa}
                        onChange={(e) => handleItemChange(item.id, "gpa", e.target.value)}
                        placeholder="e.g. 3.85 / 4.0"
                        className="w-full bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-teal-600 focus:border-teal-650 text-zinc-900 dark:text-zinc-150 transition-all"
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
