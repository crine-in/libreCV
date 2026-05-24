"use client";

import React from "react";
import { Resume } from "@/lib/types";

interface TemplateProps {
  resume: Resume;
  activeSection: string;
  onSectionClick: (sectionKey: string) => void;
}

export default function DeveloperTemplate({ resume, activeSection, onSectionClick }: TemplateProps) {
  const { content, themeConfig, sectionOrder } = resume;
  const { personal, experience, education, projects, skills, languages, customSections } = content;

  // Active section indicator highlight
  const getSectionWrapperClass = (sectionKey: string) => {
    const isActive = activeSection === sectionKey;
    return `group/sec relative p-2 -m-2 rounded transition-all duration-200 cursor-pointer hover:bg-teal-500/5 hover:ring-1 hover:ring-teal-500/20 
      ${isActive ? "ring-1 ring-teal-600 bg-teal-500/5 shadow-xs" : ""}`;
  };

  const getSectionBadge = (title: string) => (
    <span className="absolute -top-3 right-2 opacity-0 group-hover/sec:opacity-100 transition-opacity duration-150 bg-teal-600 text-white text-[9px] font-bold px-1.5 py-0.5 rounded shadow-sm z-10 no-print">
      Click to Edit {title}
    </span>
  );

  return (
    <div className="flex flex-col gap-6 w-full text-zinc-800">
      {/* Name and Header Block */}
      <div 
        onClick={() => onSectionClick("personal")}
        className={getSectionWrapperClass("personal")}
      >
        {getSectionBadge("Personal Info")}
        <div className="border-b pb-4 border-zinc-200">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-2">
            <div>
              <h1 className="text-3xl font-extrabold tracking-tight" style={{ color: themeConfig.primaryColor }}>
                {personal.fullName || "Your Full Name"}
              </h1>
              <p className="text-sm font-semibold text-zinc-500 mt-1">{personal.title || "Job Title / Sector"}</p>
            </div>
            
            <div className="flex flex-wrap md:flex-col items-start md:items-end gap-x-3 gap-y-0.5 text-xs text-zinc-600 font-mono">
              {personal.email && <span>{personal.email}</span>}
              {personal.phone && <span>{personal.phone}</span>}
              {personal.location && <span>{personal.location}</span>}
              {personal.website && (
                <a href={personal.website} target="_blank" rel="noreferrer" className="underline hover:text-teal-600">
                  {personal.website.replace(/^https?:\/\//, "")}
                </a>
              )}
              {personal.linkedin && <span>{personal.linkedin}</span>}
              {personal.github && <span>{personal.github}</span>}
            </div>
          </div>
          {personal.summary && (
            <p className="text-xs text-zinc-600 mt-3 leading-relaxed text-justify font-sans">{personal.summary}</p>
          )}
        </div>
      </div>

      {/* Main Double Column Layout */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
        
        {/* Left Column - Sidebar (Skills, Languages, Education) */}
        <div className="md:col-span-1 space-y-6 border-r border-zinc-100 md:pr-4">
          {/* Skills */}
          {skills && skills.length > 0 && (
            <div 
              onClick={() => onSectionClick("skills")}
              className={getSectionWrapperClass("skills")}
            >
              {getSectionBadge("Skills")}
              <h2 className="text-xs font-bold tracking-wider uppercase border-b pb-1 mb-3 text-zinc-500 font-mono">
                // Skills & Tech
              </h2>
              <div className="space-y-4">
                {skills.map((cat) => (
                  <div key={cat.id} className="skill-block">
                    <h3 className="text-[10px] font-bold uppercase text-zinc-400 tracking-wider mb-1">{cat.category}</h3>
                    <div className="flex flex-wrap gap-1">
                      {cat.items.map((item, i) => (
                        <span key={i} className="text-[10px] font-semibold bg-zinc-100 text-zinc-700 px-2 py-0.5 rounded font-mono">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Languages */}
          {languages && languages.length > 0 && (
            <div 
              onClick={() => onSectionClick("languages")}
              className={getSectionWrapperClass("languages")}
            >
              {getSectionBadge("Languages")}
              <h2 className="text-xs font-bold tracking-wider uppercase border-b pb-1 mb-3 text-zinc-500 font-mono">
                // Languages
              </h2>
              <div className="space-y-1">
                {languages.map((lang, i) => (
                  <div key={i} className="text-xs font-medium text-zinc-700">
                    <span className="font-bold text-zinc-900">{lang.name}</span> – <span className="text-[11px] text-zinc-500 font-mono">{lang.proficiency}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Education - Placed in Sidebar to Balance Space */}
          {education && education.length > 0 && (
            <div 
              onClick={() => onSectionClick("education")}
              className={getSectionWrapperClass("education")}
            >
              {getSectionBadge("Education")}
              <h2 className="text-xs font-bold tracking-wider uppercase border-b pb-1 mb-3 text-zinc-500 font-mono">
                // Education
              </h2>
              <div className="space-y-3">
                {education.map((edu) => (
                  <div key={edu.id} className="education-block">
                    <h3 className="text-xs font-bold text-zinc-900 leading-tight">{edu.degree}</h3>
                    <p className="text-[11px] font-semibold text-zinc-600 mt-0.5">{edu.fieldOfStudy}</p>
                    <p className="text-[10px] text-zinc-500 font-medium">{edu.institution}</p>
                    <div className="text-[9px] font-bold text-zinc-400 mt-1 font-mono">
                      {edu.startDate.split("-")[0]} – {edu.endDate.split("-")[0]}
                      {edu.gpa && <span> | GPA: {edu.gpa}</span>}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Column - Main Feed (Experience, Projects, Custom Sections) */}
        <div className="md:col-span-2 space-y-6">
          {/* Experience */}
          {experience && experience.length > 0 && (
            <div 
              onClick={() => onSectionClick("experience")}
              className={getSectionWrapperClass("experience")}
            >
              {getSectionBadge("Experience")}
              <h2 className="text-xs font-bold tracking-wider uppercase border-b pb-1 mb-3 text-zinc-500 font-mono">
                // Work Experience
              </h2>
              <div className="space-y-4">
                {experience.map((exp) => (
                  <div key={exp.id} className="experience-block">
                    <div className="flex justify-between items-start gap-1">
                      <div>
                        <h3 className="text-xs font-bold text-zinc-900">{exp.position}</h3>
                        <p className="text-xs font-semibold text-zinc-600">{exp.company} <span className="text-zinc-400 font-normal">| {exp.location}</span></p>
                      </div>
                      <div className="text-[10px] font-semibold text-zinc-400 font-mono whitespace-nowrap pt-0.5">
                        {exp.startDate} – {exp.current ? "Present" : exp.endDate}
                      </div>
                    </div>
                    {exp.description && (
                      <p className="text-xs text-zinc-600 mt-1.5 leading-relaxed whitespace-pre-line text-justify font-sans">
                        {exp.description}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Projects */}
          {projects && projects.length > 0 && (
            <div 
              onClick={() => onSectionClick("projects")}
              className={getSectionWrapperClass("projects")}
            >
              {getSectionBadge("Projects")}
              <h2 className="text-xs font-bold tracking-wider uppercase border-b pb-1 mb-3 text-zinc-500 font-mono">
                // Projects & Open Source
              </h2>
              <div className="space-y-4">
                {projects.map((proj) => (
                  <div key={proj.id} className="project-block">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xs font-bold text-zinc-900">{proj.name}</h3>
                      {proj.url && (
                        <a href={proj.url} target="_blank" rel="noreferrer" className="text-[10px] text-teal-600 hover:underline font-mono">
                          git_link
                        </a>
                      )}
                    </div>
                    <p className="text-xs text-zinc-600 mt-1 leading-relaxed text-justify font-sans">{proj.description}</p>
                    {proj.technologies && proj.technologies.length > 0 && (
                      <div className="flex flex-wrap gap-1 mt-1.5">
                        {proj.technologies.map((tech, i) => (
                          <span key={i} className="text-[9px] font-semibold text-zinc-500 bg-zinc-50 border border-zinc-200/60 px-1 py-0.2 rounded font-mono">
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Custom Sections */}
          {customSections && customSections.length > 0 && (
            <div className="space-y-4">
              {customSections.map((sec) => (
                <div 
                  key={sec.id}
                  onClick={() => onSectionClick(`custom-${sec.id}`)}
                  className={getSectionWrapperClass(`custom-${sec.id}`)}
                >
                  {getSectionBadge(sec.title)}
                  <h2 className="text-xs font-bold tracking-wider uppercase border-b pb-1 mb-3 text-zinc-500 font-mono">
                    // {sec.title}
                  </h2>
                  <div className="space-y-3">
                    {sec.items.map((item) => (
                      <div key={item.id} className="custom-block">
                        <div className="flex justify-between items-start">
                          <h3 className="text-xs font-bold text-zinc-900">{item.title}</h3>
                          {item.date && (
                            <span className="text-[10px] font-semibold text-zinc-400 font-mono">{item.date}</span>
                          )}
                        </div>
                        {item.subtitle && <p className="text-xs font-semibold text-zinc-600 mt-0.5">{item.subtitle}</p>}
                        {item.description && <p className="text-xs text-zinc-600 mt-1 leading-relaxed text-justify font-sans">{item.description}</p>}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
