"use client";

import React, { useState } from "react";
import { useResumeStore } from "@/store/resumeStore";
import { ProjectItem } from "@/lib/types";
import { Plus, Trash2, ChevronDown, ChevronUp, Link as LinkIcon, X } from "lucide-react";

export default function ProjectsEditor() {
  const { 
    resume, 
    addProject, 
    updateProject, 
    removeProject,
    activeItemId,
    setActiveItemId
  } = useResumeStore();
  
  const projects = resume.content.projects || [];
  const [techInputs, setTechInputs] = useState<{ [itemId: string]: string }>({});

  const handleItemChange = (id: string, field: keyof ProjectItem, value: any) => {
    updateProject(id, { [field]: value });
  };

  const handleAddTech = (itemId: string) => {
    const input = techInputs[itemId]?.trim();
    if (!input) return;

    const currentItem = projects.find(item => item.id === itemId);
    if (!currentItem) return;

    const currentTech = currentItem.technologies || [];
    if (!currentTech.includes(input)) {
      updateProject(itemId, { technologies: [...currentTech, input] });
    }

    setTechInputs(prev => ({ ...prev, [itemId]: "" }));
  };

  const handleRemoveTech = (itemId: string, tech: string) => {
    const currentItem = projects.find(item => item.id === itemId);
    if (!currentItem) return;

    const currentTech = currentItem.technologies || [];
    updateProject(itemId, { technologies: currentTech.filter(t => t !== tech) });
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>, itemId: string) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleAddTech(itemId);
    }
  };

  return (
    <div className="space-y-6 animate-slide-up">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">Projects</h2>
          <p className="text-xs text-zinc-500 mt-1">Showcase personal, academic, or professional projects.</p>
        </div>
        <button
          onClick={addProject}
          className="flex items-center gap-1 text-xs font-bold text-white bg-teal-700 hover:bg-teal-800 transition-colors px-3 py-1.5 rounded-lg cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          Add Project
        </button>
      </div>

      {projects.length === 0 ? (
        <div className="text-center py-10 border border-dashed border-zinc-200 dark:border-zinc-800 rounded-xl">
          <p className="text-sm text-zinc-500">No projects added yet.</p>
          <button
            onClick={addProject}
            className="text-xs font-bold text-teal-700 hover:underline mt-2"
          >
            Click here to add your first project
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {projects.map((item) => {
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
                      {item.name || "Untitled Project"}
                    </h3>
                    {item.technologies && item.technologies.length > 0 && (
                      <p className="text-xs text-zinc-500 truncate mt-0.5">
                        {item.technologies.join(", ")}
                      </p>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        if (confirm("Are you sure you want to remove this project?")) {
                          removeProject(item.id);
                        }
                      }}
                      className="p-1.5 text-zinc-400 hover:text-red-500 rounded-lg transition-colors cursor-pointer"
                      title="Delete project"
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
                      <label className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">Project Name</label>
                      <input
                        type="text"
                        value={item.name}
                        onChange={(e) => handleItemChange(item.id, "name", e.target.value)}
                        placeholder="e.g. AgriSensor: IoT Soil Monitoring Setup"
                        className="w-full bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-teal-600 focus:border-teal-650 text-zinc-900 dark:text-zinc-150 transition-all"
                      />
                    </div>

                    <div className="flex flex-col gap-1">
                      <label className="text-[10px] font-bold uppercase tracking-wider text-zinc-400 flex items-center gap-1">
                        <LinkIcon className="w-3 h-3" /> Project Link / URL
                      </label>
                      <input
                        type="url"
                        value={item.url}
                        onChange={(e) => handleItemChange(item.id, "url", e.target.value)}
                        placeholder="e.g. https://github.com/username/project"
                        className="w-full bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-teal-600 focus:border-teal-650 text-zinc-900 dark:text-zinc-150 transition-all"
                      />
                    </div>

                    <div className="md:col-span-2 flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">Technologies & Tools</label>
                      
                      {/* Tech list tag layout */}
                      <div className="flex flex-wrap gap-1.5 mb-2">
                        {item.technologies && item.technologies.map((tech) => (
                          <span 
                            key={tech} 
                            className="inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-md bg-teal-50 dark:bg-teal-950/40 text-teal-800 dark:text-teal-300 border border-teal-200/50 dark:border-teal-900/30"
                          >
                            {tech}
                            <button
                              type="button"
                              onClick={() => handleRemoveTech(item.id, tech)}
                              className="text-teal-600 dark:text-teal-400 hover:text-teal-850 cursor-pointer"
                            >
                              <X className="w-3 h-3" />
                            </button>
                          </span>
                        ))}
                      </div>

                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={techInputs[item.id] || ""}
                          onChange={(e) => setTechInputs(prev => ({ ...prev, [item.id]: e.target.value }))}
                          onKeyDown={(e) => handleKeyPress(e, item.id)}
                          placeholder="Add technology (e.g. React, Python, Soil Sensor) and press Enter"
                          className="flex-1 bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-lg px-3 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-teal-600 focus:border-teal-650 text-zinc-900 dark:text-zinc-150 transition-all"
                        />
                        <button
                          type="button"
                          onClick={() => handleAddTech(item.id)}
                          className="bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-700 dark:text-zinc-300 px-3 py-1 text-xs font-semibold rounded-lg border border-zinc-250 dark:border-zinc-700/60 cursor-pointer"
                        >
                          Add
                        </button>
                      </div>
                    </div>

                    <div className="md:col-span-2 flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">Description</label>
                      <textarea
                        value={item.description}
                        onChange={(e) => handleItemChange(item.id, "description", e.target.value)}
                        rows={4}
                        placeholder="Provide details about the project goals, implementation, and your primary contributions..."
                        className="w-full bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-lg px-3 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-teal-600 focus:border-teal-650 text-zinc-900 dark:text-zinc-150 transition-all leading-relaxed resize-y"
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
