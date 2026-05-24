"use client";

import React from "react";
import { Resume } from "@/lib/types";

interface TemplateProps {
  resume: Resume;
  activeSection: string;
  onSectionClick: (sectionKey: string) => void;
}

export default function MinimalTemplate({ resume, activeSection, onSectionClick }: TemplateProps) {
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
      {/* Header / Personal Details */}
      <div 
        onClick={() => onSectionClick("personal")}
        className={getSectionWrapperClass("personal")}
      >
        {getSectionBadge("Personal Info")}
        <div className="text-center md:text-left border-b pb-4 border-zinc-200">
          <h1 className="text-3xl font-bold tracking-tight" style={{ color: themeConfig.primaryColor }}>
            {personal.fullName || "Your Full Name"}
          </h1>
          <p className="text-base font-medium text-zinc-500 mt-1">{personal.title || "Job Title / Sector"}</p>
          
          <div className="flex flex-wrap justify-center md:justify-start gap-x-4 gap-y-1 text-xs text-zinc-600 mt-2 font-medium">
            {personal.email && <span>{personal.email}</span>}
            {personal.phone && <span>• {personal.phone}</span>}
            {personal.location && <span>• {personal.location}</span>}
            {personal.website && (
              <a href={personal.website} target="_blank" rel="noreferrer" className="underline hover:text-teal-600">
                • {personal.website.replace(/^https?:\/\//, "")}
              </a>
            )}
            {personal.linkedin && <span>• {personal.linkedin}</span>}
            {personal.github && <span>• {personal.github}</span>}
          </div>
          {personal.summary && (
            <p className="text-xs text-zinc-600 mt-3 leading-relaxed text-justify">{personal.summary}</p>
          )}
        </div>
      </div>

      {/* Render Dynamic Ordered Sections */}
      {sectionOrder.map((sectionKey) => {
        if (sectionKey === "personal") return null;

        if (sectionKey === "experience" && experience && experience.length > 0) {
          return (
            <div 
              key="experience"
              onClick={() => onSectionClick("experience")}
              className={getSectionWrapperClass("experience")}
            >
              {getSectionBadge("Experience")}
              <h2 className="text-sm font-bold tracking-wider uppercase border-b pb-1 mb-3" style={{ color: themeConfig.primaryColor }}>
                Work Experience
              </h2>
              <div className="space-y-4">
                {experience.map((exp) => (
                  <div key={exp.id} className="experience-block flex flex-col sm:flex-row justify-between items-start gap-1">
                    <div className="flex-1">
                      <h3 className="text-xs font-bold text-zinc-900">{exp.position}</h3>
                      <p className="text-xs font-semibold text-zinc-600">{exp.company} <span className="text-zinc-400 font-normal">| {exp.location}</span></p>
                      {exp.description && (
                        <p className="text-xs text-zinc-600 mt-1.5 leading-relaxed whitespace-pre-line text-justify">
                          {exp.description}
                        </p>
                      )}
                    </div>
                    <div className="text-[11px] font-semibold text-zinc-500 min-w-[100px] text-left sm:text-right shrink-0 mt-0.5">
                      {exp.startDate} – {exp.current ? "Present" : exp.endDate}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        }

        if (sectionKey === "education" && education && education.length > 0) {
          return (
            <div 
              key="education"
              onClick={() => onSectionClick("education")}
              className={getSectionWrapperClass("education")}
            >
              {getSectionBadge("Education")}
              <h2 className="text-sm font-bold tracking-wider uppercase border-b pb-1 mb-3" style={{ color: themeConfig.primaryColor }}>
                Education
              </h2>
              <div className="space-y-3">
                {education.map((edu) => (
                  <div key={edu.id} className="education-block flex flex-col sm:flex-row justify-between items-start gap-1">
                    <div>
                      <h3 className="text-xs font-bold text-zinc-900">{edu.degree} in {edu.fieldOfStudy}</h3>
                      <p className="text-xs font-semibold text-zinc-600">{edu.institution} <span className="text-zinc-400 font-normal">| {edu.location}</span></p>
                    </div>
                    <div className="text-[11px] font-semibold text-zinc-500 text-left sm:text-right shrink-0">
                      <div>{edu.startDate} – {edu.endDate}</div>
                      {edu.gpa && <div className="text-[10px]">GPA: {edu.gpa}</div>}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        }

        if (sectionKey === "projects" && projects && projects.length > 0) {
          return (
            <div 
              key="projects"
              onClick={() => onSectionClick("projects")}
              className={getSectionWrapperClass("projects")}
            >
              {getSectionBadge("Projects")}
              <h2 className="text-sm font-bold tracking-wider uppercase border-b pb-1 mb-3" style={{ color: themeConfig.primaryColor }}>
                Projects & Initiatives
              </h2>
              <div className="space-y-3">
                {projects.map((proj) => (
                  <div key={proj.id} className="project-block">
                    <div className="flex items-center gap-2">
                      <h3 className="text-xs font-bold text-zinc-900">{proj.name}</h3>
                      {proj.url && (
                        <a href={proj.url} target="_blank" rel="noreferrer" className="text-[10px] text-zinc-400 hover:text-teal-600 underline">
                          Link
                        </a>
                      )}
                    </div>
                    <p className="text-xs text-zinc-600 mt-1 leading-relaxed text-justify">{proj.description}</p>
                    {proj.technologies && proj.technologies.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mt-1.5">
                        {proj.technologies.map((tech, i) => (
                          <span key={i} className="text-[9px] font-semibold bg-zinc-100 text-zinc-600 px-1.5 py-0.5 rounded">
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          );
        }

        if (sectionKey === "skills" && skills && skills.length > 0) {
          return (
            <div 
              key="skills"
              onClick={() => onSectionClick("skills")}
              className={getSectionWrapperClass("skills")}
            >
              {getSectionBadge("Skills")}
              <h2 className="text-sm font-bold tracking-wider uppercase border-b pb-1 mb-3" style={{ color: themeConfig.primaryColor }}>
                Key Skills & Core Competencies
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {skills.map((cat) => (
                  <div key={cat.id} className="skill-block">
                    <h3 className="text-[11px] font-bold uppercase text-zinc-500 tracking-wider mb-1">{cat.category}</h3>
                    <p className="text-xs text-zinc-700 leading-relaxed">
                      {cat.items.join(", ")}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          );
        }

        if (sectionKey === "languages" && languages && languages.length > 0) {
          return (
            <div 
              key="languages"
              onClick={() => onSectionClick("languages")}
              className={getSectionWrapperClass("languages")}
            >
              {getSectionBadge("Languages")}
              <h2 className="text-sm font-bold tracking-wider uppercase border-b pb-1 mb-3" style={{ color: themeConfig.primaryColor }}>
                Languages
              </h2>
              <div className="flex flex-wrap gap-x-6 gap-y-1">
                {languages.map((lang, i) => (
                  <div key={i} className="text-xs font-semibold text-zinc-800">
                    {lang.name} <span className="text-zinc-400 font-normal">({lang.proficiency})</span>
                  </div>
                ))}
              </div>
            </div>
          );
        }

        if (sectionKey === "customSections" && customSections && customSections.length > 0) {
          return (
            <div key="customSections" className="space-y-4">
              {customSections.map((sec) => (
                <div 
                  key={sec.id}
                  onClick={() => onSectionClick(`custom-${sec.id}`)}
                  className={getSectionWrapperClass(`custom-${sec.id}`)}
                >
                  {getSectionBadge(sec.title)}
                  <h2 className="text-sm font-bold tracking-wider uppercase border-b pb-1 mb-3" style={{ color: themeConfig.primaryColor }}>
                    {sec.title}
                  </h2>
                  <div className="space-y-3">
                    {sec.items.map((item) => (
                      <div key={item.id} className="custom-block flex flex-col sm:flex-row justify-between items-start gap-1">
                        <div>
                          <h3 className="text-xs font-bold text-zinc-900">{item.title}</h3>
                          {item.subtitle && <p className="text-xs font-semibold text-zinc-600">{item.subtitle}</p>}
                          {item.description && <p className="text-xs text-zinc-600 mt-1 leading-relaxed text-justify">{item.description}</p>}
                        </div>
                        {item.date && (
                          <div className="text-[11px] font-semibold text-zinc-500 shrink-0 text-left sm:text-right mt-0.5">
                            {item.date}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          );
        }

        return null;
      })}
    </div>
  );
}
