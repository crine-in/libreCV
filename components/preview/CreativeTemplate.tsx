"use client";

import React from "react";
import { Resume } from "@/lib/types";

interface TemplateProps {
  resume: Resume;
  activeSection: string;
  onSectionClick: (sectionKey: string) => void;
}

export default function CreativeTemplate({ resume, activeSection, onSectionClick }: TemplateProps) {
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
      {/* Creative Dynamic Header */}
      <div 
        onClick={() => onSectionClick("personal")}
        className={getSectionWrapperClass("personal")}
      >
        {getSectionBadge("Personal Info")}
        <div className="flex flex-col md:flex-row justify-between items-start border-b pb-4 border-zinc-200 gap-4">
          <div className="flex-1">
            <h1 className="text-4xl font-black tracking-tight" style={{ color: themeConfig.primaryColor }}>
              {personal.fullName || "Your Full Name"}
            </h1>
            <p className="text-base font-extrabold text-zinc-500 tracking-wide mt-1 uppercase">{personal.title || "Job Title / Sector"}</p>
            {personal.summary && (
              <p className="text-xs text-zinc-600 mt-3 leading-relaxed text-justify">{personal.summary}</p>
            )}
          </div>
          
          <div className="flex flex-wrap md:flex-col md:items-end gap-x-4 gap-y-1 text-xs font-semibold text-zinc-500 shrink-0 bg-zinc-50 border border-zinc-150 p-3 rounded-md">
            {personal.email && <div className="flex items-center gap-1.5"><span>{personal.email}</span></div>}
            {personal.phone && <div className="flex items-center gap-1.5"><span>{personal.phone}</span></div>}
            {personal.location && <div className="flex items-center gap-1.5"><span>{personal.location}</span></div>}
            {personal.website && (
              <a href={personal.website} target="_blank" rel="noreferrer" className="underline text-teal-600 hover:text-teal-800">
                {personal.website.replace(/^https?:\/\//, "")}
              </a>
            )}
            {personal.linkedin && <div>{personal.linkedin}</div>}
            {personal.github && <div>{personal.github}</div>}
          </div>
        </div>
      </div>

      {/* Asymmetric Double Column */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        
        {/* Right side is Main Experience (col-span-8) */}
        <div className="md:col-span-7 space-y-6">
          {/* Experience */}
          {experience && experience.length > 0 && (
            <div 
              onClick={() => onSectionClick("experience")}
              className={getSectionWrapperClass("experience")}
            >
              {getSectionBadge("Experience")}
              <h2 className="text-sm font-extrabold tracking-widest uppercase border-b pb-2 mb-3" style={{ color: themeConfig.primaryColor, borderBottomColor: `${themeConfig.primaryColor}33` }}>
                The Journey
              </h2>
              <div className="space-y-4">
                {experience.map((exp) => (
                  <div key={exp.id} className="experience-block border-l-2 pl-3 border-zinc-100 relative">
                    {/* Visual Timeline Dot */}
                    <div className="absolute -left-[5px] top-1.5 w-2 h-2 rounded-full" style={{ backgroundColor: themeConfig.primaryColor }} />
                    <div className="flex justify-between items-start gap-1">
                      <div>
                        <h3 className="text-xs font-bold text-zinc-900">{exp.position}</h3>
                        <p className="text-xs font-semibold text-zinc-500">{exp.company} | {exp.location}</p>
                      </div>
                      <span className="text-[10px] font-bold text-zinc-400 bg-zinc-50 border border-zinc-200/50 px-2 py-0.5 rounded-sm shrink-0 whitespace-nowrap">
                        {exp.startDate} – {exp.current ? "Present" : exp.endDate}
                      </span>
                    </div>
                    {exp.description && (
                      <p className="text-xs text-zinc-600 mt-1.5 leading-relaxed whitespace-pre-line text-justify">
                        {exp.description}
                      </p>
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
                  <h2 className="text-sm font-extrabold tracking-widest uppercase border-b pb-2 mb-3" style={{ color: themeConfig.primaryColor, borderBottomColor: `${themeConfig.primaryColor}33` }}>
                    {sec.title}
                  </h2>
                  <div className="space-y-3">
                    {sec.items.map((item) => (
                      <div key={item.id} className="custom-block border-l-2 pl-3 border-zinc-100 relative">
                        <div className="absolute -left-[5px] top-1.5 w-2 h-2 rounded-full" style={{ backgroundColor: themeConfig.primaryColor }} />
                        <div className="flex justify-between items-start">
                          <div>
                            <h3 className="text-xs font-bold text-zinc-900">{item.title}</h3>
                            {item.subtitle && <p className="text-xs font-semibold text-zinc-500 mt-0.5">{item.subtitle}</p>}
                          </div>
                          {item.date && (
                            <span className="text-[10px] font-bold text-zinc-400 bg-zinc-50 border px-2 py-0.5 rounded-sm">{item.date}</span>
                          )}
                        </div>
                        {item.description && <p className="text-xs text-zinc-600 mt-1 leading-relaxed text-justify">{item.description}</p>}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Left side is Skills & Projects (col-span-4) */}
        <div className="md:col-span-5 space-y-6">
          {/* Skills */}
          {skills && skills.length > 0 && (
            <div 
              onClick={() => onSectionClick("skills")}
              className={getSectionWrapperClass("skills")}
            >
              {getSectionBadge("Skills")}
              <h2 className="text-sm font-extrabold tracking-widest uppercase border-b pb-2 mb-3" style={{ color: themeConfig.primaryColor, borderBottomColor: `${themeConfig.primaryColor}33` }}>
                Expertise
              </h2>
              <div className="space-y-3">
                {skills.map((cat) => (
                  <div key={cat.id} className="skill-block bg-zinc-50 border border-zinc-200/50 p-2.5 rounded">
                    <h3 className="text-[10px] font-bold uppercase text-zinc-500 mb-1 leading-tight">{cat.category}</h3>
                    <p className="text-xs text-zinc-700 leading-relaxed font-semibold">
                      {cat.items.join(" • ")}
                    </p>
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
              <h2 className="text-sm font-extrabold tracking-widest uppercase border-b pb-2 mb-3" style={{ color: themeConfig.primaryColor, borderBottomColor: `${themeConfig.primaryColor}33` }}>
                Highlights
              </h2>
              <div className="space-y-3">
                {projects.map((proj) => (
                  <div key={proj.id} className="project-block border-l-2 border-teal-600/30 pl-2">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xs font-bold text-zinc-900">{proj.name}</h3>
                      {proj.url && (
                        <a href={proj.url} target="_blank" rel="noreferrer" className="text-[9px] text-teal-600 font-bold uppercase tracking-wider hover:underline">
                          Link
                        </a>
                      )}
                    </div>
                    <p className="text-xs text-zinc-600 mt-1 leading-relaxed text-justify">{proj.description}</p>
                    {proj.technologies && proj.technologies.length > 0 && (
                      <p className="text-[9px] font-semibold text-zinc-400 mt-1">
                        Tools: {proj.technologies.join(", ")}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Education */}
          {education && education.length > 0 && (
            <div 
              onClick={() => onSectionClick("education")}
              className={getSectionWrapperClass("education")}
            >
              {getSectionBadge("Education")}
              <h2 className="text-sm font-extrabold tracking-widest uppercase border-b pb-2 mb-3" style={{ color: themeConfig.primaryColor, borderBottomColor: `${themeConfig.primaryColor}33` }}>
                Studies
              </h2>
              <div className="space-y-3">
                {education.map((edu) => (
                  <div key={edu.id} className="education-block border-l-2 border-amber-500/30 pl-2">
                    <h3 className="text-xs font-bold text-zinc-900 leading-tight">{edu.degree}</h3>
                    <p className="text-[11px] font-semibold text-zinc-600 mt-0.5">{edu.fieldOfStudy}</p>
                    <p className="text-[10px] text-zinc-500 font-semibold">{edu.institution} <span className="text-[9px] text-zinc-400 font-medium">({edu.startDate.split("-")[0]} – {edu.endDate.split("-")[0]})</span></p>
                    {edu.gpa && <div className="text-[9px] font-bold text-zinc-400 mt-0.5">GPA: {edu.gpa}</div>}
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
              <h2 className="text-sm font-extrabold tracking-widest uppercase border-b pb-2 mb-3" style={{ color: themeConfig.primaryColor, borderBottomColor: `${themeConfig.primaryColor}33` }}>
                Languages
              </h2>
              <div className="flex flex-wrap gap-2">
                {languages.map((lang, i) => (
                  <span key={i} className="text-[10px] font-bold uppercase tracking-wide bg-zinc-100 text-zinc-700 px-2 py-0.5 rounded-sm">
                    {lang.name} <span className="text-[9px] font-normal text-zinc-400 lowercase">({lang.proficiency})</span>
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
