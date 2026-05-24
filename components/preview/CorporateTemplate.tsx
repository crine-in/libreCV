"use client";

import React from "react";
import { Resume } from "@/lib/types";

interface TemplateProps {
  resume: Resume;
  activeSection: string;
  onSectionClick: (sectionKey: string) => void;
}

export default function CorporateTemplate({ resume, activeSection, onSectionClick }: TemplateProps) {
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
    <div className="flex flex-col gap-5 w-full text-zinc-800">
      {/* Symmetrical Corporate Centered Header */}
      <div 
        onClick={() => onSectionClick("personal")}
        className={getSectionWrapperClass("personal")}
      >
        {getSectionBadge("Personal Info")}
        <div className="text-center pb-4 border-b-2 border-zinc-900">
          <h1 className="text-3xl font-extrabold tracking-tight uppercase" style={{ color: themeConfig.primaryColor }}>
            {personal.fullName || "Your Full Name"}
          </h1>
          <p className="text-xs tracking-widest font-bold text-zinc-500 uppercase mt-1.5">{personal.title || "Job Title / Sector"}</p>
          
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-1 text-xs text-zinc-600 mt-3 font-semibold">
            {personal.email && <span>Email: {personal.email}</span>}
            {personal.phone && <span>Tel: {personal.phone}</span>}
            {personal.location && <span>Loc: {personal.location}</span>}
            {personal.website && (
              <a href={personal.website} target="_blank" rel="noreferrer" className="underline hover:text-teal-600">
                Web: {personal.website.replace(/^https?:\/\//, "")}
              </a>
            )}
            {personal.linkedin && <span>LinkedIn: {personal.linkedin}</span>}
            {personal.github && <span>GitHub: {personal.github}</span>}
          </div>
          {personal.summary && (
            <p className="text-xs text-zinc-600 mt-3 leading-relaxed text-justify px-4">{personal.summary}</p>
          )}
        </div>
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
              <h2 className="text-xs font-extrabold tracking-wider uppercase border-l-4 pl-2 mb-3 py-0.5" style={{ color: themeConfig.primaryColor, borderLeftColor: themeConfig.primaryColor }}>
                Professional Experience
              </h2>
              <div className="space-y-4">
                {experience.map((exp) => (
                  <div key={exp.id} className="experience-block">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="text-xs font-bold text-zinc-900 uppercase tracking-wide">{exp.position}</h3>
                        <p className="text-xs font-semibold text-zinc-600">{exp.company} <span className="text-zinc-400 font-normal">| {exp.location}</span></p>
                      </div>
                      <span className="text-xs font-bold text-zinc-500 whitespace-nowrap pt-0.5">
                        {exp.startDate} – {exp.current ? "Present" : exp.endDate}
                      </span>
                    </div>
                    {exp.description && (
                      <p className="text-xs text-zinc-600 mt-2 leading-relaxed whitespace-pre-line text-justify">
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
              <h2 className="text-xs font-extrabold tracking-wider uppercase border-l-4 pl-2 mb-3 py-0.5" style={{ color: themeConfig.primaryColor, borderLeftColor: themeConfig.primaryColor }}>
                Education & Credentials
              </h2>
              <div className="space-y-3">
                {education.map((edu) => (
                  <div key={edu.id} className="education-block flex justify-between items-start">
                    <div>
                      <h3 className="text-xs font-bold text-zinc-900 uppercase tracking-wide">{edu.degree} in {edu.fieldOfStudy}</h3>
                      <p className="text-xs font-semibold text-zinc-600">{edu.institution} <span className="text-zinc-400 font-normal">| {edu.location}</span></p>
                    </div>
                    <div className="text-xs font-bold text-zinc-500 text-right shrink-0">
                      <div>{edu.startDate} – {edu.endDate}</div>
                      {edu.gpa && <div className="text-[10px] font-medium mt-0.5">GPA: {edu.gpa}</div>}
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
              <h2 className="text-xs font-extrabold tracking-wider uppercase border-l-4 pl-2 mb-3 py-0.5" style={{ color: themeConfig.primaryColor, borderLeftColor: themeConfig.primaryColor }}>
                Key Projects & Engagements
              </h2>
              <div className="space-y-3">
                {projects.map((proj) => (
                  <div key={proj.id} className="project-block">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xs font-bold text-zinc-900 uppercase tracking-wide">{proj.name}</h3>
                      {proj.url && (
                        <a href={proj.url} target="_blank" rel="noreferrer" className="text-[10px] text-zinc-400 hover:text-teal-600 underline font-semibold">
                          View Project
                        </a>
                      )}
                    </div>
                    <p className="text-xs text-zinc-600 mt-1 leading-relaxed text-justify">{proj.description}</p>
                    {proj.technologies && proj.technologies.length > 0 && (
                      <div className="flex flex-wrap gap-1 mt-1.5">
                        {proj.technologies.map((tech, i) => (
                          <span key={i} className="text-[9px] font-bold text-zinc-500 uppercase bg-zinc-50 border px-2 py-0.2 rounded-xs">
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
              <h2 className="text-xs font-extrabold tracking-wider uppercase border-l-4 pl-2 mb-3 py-0.5" style={{ color: themeConfig.primaryColor, borderLeftColor: themeConfig.primaryColor }}>
                Competencies & Certifications
              </h2>
              <div className="space-y-2">
                {skills.map((cat) => (
                  <div key={cat.id} className="skill-block grid grid-cols-4 gap-2">
                    <span className="text-[10px] font-bold uppercase text-zinc-500 col-span-1 pt-0.5 leading-tight">{cat.category}</span>
                    <span className="text-xs text-zinc-700 col-span-3 leading-relaxed">
                      {cat.items.join(", ")}
                    </span>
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
              <h2 className="text-xs font-extrabold tracking-wider uppercase border-l-4 pl-2 mb-3 py-0.5" style={{ color: themeConfig.primaryColor, borderLeftColor: themeConfig.primaryColor }}>
                Languages
              </h2>
              <div className="flex flex-wrap gap-x-8 gap-y-1">
                {languages.map((lang, i) => (
                  <div key={i} className="text-xs font-bold text-zinc-800 uppercase tracking-wide">
                    {lang.name} <span className="text-zinc-400 font-normal lowercase">({lang.proficiency})</span>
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
                  <h2 className="text-xs font-extrabold tracking-wider uppercase border-l-4 pl-2 mb-3 py-0.5" style={{ color: themeConfig.primaryColor, borderLeftColor: themeConfig.primaryColor }}>
                    {sec.title}
                  </h2>
                  <div className="space-y-3">
                    {sec.items.map((item) => (
                      <div key={item.id} className="custom-block flex justify-between items-start">
                        <div>
                          <h3 className="text-xs font-bold text-zinc-900 uppercase tracking-wide">{item.title}</h3>
                          {item.subtitle && <p className="text-xs font-semibold text-zinc-600 mt-0.5">{item.subtitle}</p>}
                          {item.description && <p className="text-xs text-zinc-600 mt-1.5 leading-relaxed text-justify">{item.description}</p>}
                        </div>
                        {item.date && (
                          <div className="text-xs font-bold text-zinc-500 shrink-0 text-right">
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
