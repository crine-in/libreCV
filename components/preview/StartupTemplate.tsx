"use client";

import React from "react";
import { Resume } from "@/lib/types";

interface TemplateProps {
  resume: Resume;
  activeSection: string;
  onSectionClick: (sectionKey: string) => void;
}

export default function StartupTemplate({ resume, activeSection, onSectionClick }: TemplateProps) {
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
      {/* Sleek, Modern Startup Header */}
      <div 
        onClick={() => onSectionClick("personal")}
        className={getSectionWrapperClass("personal")}
      >
        {getSectionBadge("Personal Info")}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end border-b pb-5 border-zinc-150">
          <div>
            <h1 className="text-3.5xl font-extrabold tracking-tight" style={{ color: themeConfig.primaryColor }}>
              {personal.fullName || "Your Full Name"}
            </h1>
            <p className="text-sm font-semibold text-zinc-500 mt-1 uppercase tracking-wider">{personal.title || "Job Title / Sector"}</p>
          </div>
          
          <div className="flex flex-col md:items-end text-xs text-zinc-500 mt-3 md:mt-0 gap-1 font-medium">
            {personal.email && <span>{personal.email}</span>}
            {personal.phone && <span>{personal.phone}</span>}
            {personal.location && <span>{personal.location}</span>}
            {personal.website && (
              <a href={personal.website} target="_blank" rel="noreferrer" className="underline font-semibold hover:text-teal-600">
                {personal.website.replace(/^https?:\/\//, "")}
              </a>
            )}
            <div className="flex gap-2 mt-1">
              {personal.linkedin && <span className="bg-zinc-100 text-zinc-700 px-2 py-0.5 rounded text-[10px]">{personal.linkedin}</span>}
              {personal.github && <span className="bg-zinc-100 text-zinc-700 px-2 py-0.5 rounded text-[10px]">{personal.github}</span>}
            </div>
          </div>
        </div>
        {personal.summary && (
          <div className="mt-4 bg-zinc-50/50 p-3 rounded-lg border border-zinc-100 text-xs text-zinc-650 leading-relaxed text-justify">
            {personal.summary}
          </div>
        )}
      </div>

      {/* Ordered Sections */}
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
              <div className="flex items-center gap-2 mb-3">
                <span className="w-2 h-4 rounded-xs" style={{ backgroundColor: themeConfig.primaryColor }}></span>
                <h2 className="text-xs font-extrabold tracking-wider uppercase text-zinc-500">
                  Professional Journey
                </h2>
              </div>
              <div className="space-y-4">
                {experience.map((exp) => (
                  <div key={exp.id} className="experience-block">
                    <div className="flex justify-between items-baseline">
                      <h3 className="text-xs font-bold text-zinc-900">{exp.position}</h3>
                      <span className="text-[11px] font-bold text-zinc-500 whitespace-nowrap bg-zinc-100 px-2 py-0.5 rounded-full">
                        {exp.startDate} – {exp.current ? "Present" : exp.endDate}
                      </span>
                    </div>
                    <p className="text-[11px] font-semibold text-zinc-500 mt-0.5">{exp.company} • {exp.location}</p>
                    {exp.description && (
                      <p className="text-xs text-zinc-600 mt-2 leading-relaxed whitespace-pre-line text-justify pl-3 border-l border-zinc-200">
                        {exp.description}
                      </p>
                    )}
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
              <div className="flex items-center gap-2 mb-3">
                <span className="w-2 h-4 rounded-xs" style={{ backgroundColor: themeConfig.primaryColor }}></span>
                <h2 className="text-xs font-extrabold tracking-wider uppercase text-zinc-500">
                  Education & Foundation
                </h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {education.map((edu) => (
                  <div key={edu.id} className="education-block bg-zinc-50/20 p-3 rounded-lg border border-zinc-100/50 flex flex-col justify-between">
                    <div>
                      <h3 className="text-xs font-bold text-zinc-900">{edu.degree}</h3>
                      <p className="text-[11px] font-medium text-zinc-600">{edu.fieldOfStudy}</p>
                      <p className="text-[10px] text-zinc-500 mt-1">{edu.institution} | {edu.location}</p>
                    </div>
                    <div className="flex justify-between items-baseline mt-2 pt-2 border-t border-zinc-100 text-[10px] font-bold text-zinc-500">
                      <span>{edu.startDate} – {edu.endDate}</span>
                      {edu.gpa && <span>GPA: {edu.gpa}</span>}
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
              <div className="flex items-center gap-2 mb-3">
                <span className="w-2 h-4 rounded-xs" style={{ backgroundColor: themeConfig.primaryColor }}></span>
                <h2 className="text-xs font-extrabold tracking-wider uppercase text-zinc-500">
                  Innovation & Projects
                </h2>
              </div>
              <div className="space-y-3">
                {projects.map((proj) => (
                  <div key={proj.id} className="project-block">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xs font-bold text-zinc-900">{proj.name}</h3>
                      {proj.url && (
                        <a href={proj.url} target="_blank" rel="noreferrer" className="text-[10px] text-teal-600 hover:underline font-bold whitespace-nowrap">
                          Explore Project →
                        </a>
                      )}
                    </div>
                    <p className="text-xs text-zinc-600 mt-1 leading-relaxed text-justify">{proj.description}</p>
                    {proj.technologies && proj.technologies.length > 0 && (
                      <div className="flex flex-wrap gap-1 mt-2">
                        {proj.technologies.map((tech, i) => (
                          <span key={i} className="text-[9px] font-bold tracking-tight text-white px-2 py-0.5 rounded-sm" style={{ backgroundColor: themeConfig.primaryColor }}>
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
              <div className="flex items-center gap-2 mb-3">
                <span className="w-2 h-4 rounded-xs" style={{ backgroundColor: themeConfig.primaryColor }}></span>
                <h2 className="text-xs font-extrabold tracking-wider uppercase text-zinc-500">
                  Core Skills
                </h2>
              </div>
              <div className="flex flex-col gap-3">
                {skills.map((cat) => (
                  <div key={cat.id} className="skill-block">
                    <h3 className="text-[10px] font-bold uppercase text-zinc-500 mb-1">{cat.category}</h3>
                    <div className="flex flex-wrap gap-1.5">
                      {cat.items.map((item, index) => (
                        <span key={index} className="text-[10px] font-medium bg-zinc-150/40 text-zinc-700 border border-zinc-200/50 px-2 py-0.5 rounded-sm">
                          {item}
                        </span>
                      ))}
                    </div>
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
              <div className="flex items-center gap-2 mb-3">
                <span className="w-2 h-4 rounded-xs" style={{ backgroundColor: themeConfig.primaryColor }}></span>
                <h2 className="text-xs font-extrabold tracking-wider uppercase text-zinc-500">
                  Languages
                </h2>
              </div>
              <div className="flex flex-wrap gap-2">
                {languages.map((lang, i) => (
                  <div key={i} className="text-xs font-semibold text-zinc-700 bg-zinc-50 border border-zinc-100 rounded px-2.5 py-1">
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
                  <div className="flex items-center gap-2 mb-3">
                    <span className="w-2 h-4 rounded-xs" style={{ backgroundColor: themeConfig.primaryColor }}></span>
                    <h2 className="text-xs font-extrabold tracking-wider uppercase text-zinc-500">
                      {sec.title}
                    </h2>
                  </div>
                  <div className="space-y-3">
                    {sec.items.map((item) => (
                      <div key={item.id} className="custom-block">
                        <div className="flex justify-between items-baseline">
                          <h3 className="text-xs font-bold text-zinc-900">{item.title}</h3>
                          {item.date && (
                            <span className="text-[10px] font-bold text-zinc-400 whitespace-nowrap bg-zinc-50 px-2 py-0.5 rounded border border-zinc-100">
                              {item.date}
                            </span>
                          )}
                        </div>
                        {item.subtitle && <p className="text-[11px] font-medium text-zinc-500">{item.subtitle}</p>}
                        {item.description && <p className="text-xs text-zinc-600 mt-1 leading-relaxed text-justify pl-3 border-l border-zinc-100">{item.description}</p>}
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
