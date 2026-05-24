"use client";

import React from "react";
import { useResumeStore } from "@/store/resumeStore";

export default function PersonalEditor() {
  const { resume, updatePersonal } = useResumeStore();
  const personal = resume.content.personal;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    updatePersonal({ [name]: value });
  };

  return (
    <div className="space-y-6 animate-slide-up">
      <div>
        <h2 className="text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">Personal Information</h2>
        <p className="text-xs text-zinc-500 mt-1">This is the top-most header of your resume. Provide accurate contact coordinates.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="flex flex-col gap-1.5">
          <label className="text-[11px] font-bold uppercase tracking-wider text-zinc-500">Full Name</label>
          <input
            type="text"
            name="fullName"
            value={personal.fullName}
            onChange={handleChange}
            placeholder="e.g. Alex Rivera"
            className="w-full bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-lg px-3.5 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-teal-600 focus:border-teal-650 text-zinc-900 dark:text-zinc-150 transition-all"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-[11px] font-bold uppercase tracking-wider text-zinc-500">Professional Title</label>
          <input
            type="text"
            name="title"
            value={personal.title}
            onChange={handleChange}
            placeholder="e.g. Sustainable Agricultural Manager"
            className="w-full bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-lg px-3.5 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-teal-600 focus:border-teal-650 text-zinc-900 dark:text-zinc-150 transition-all"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-[11px] font-bold uppercase tracking-wider text-zinc-500">Email Address</label>
          <input
            type="email"
            name="email"
            value={personal.email}
            onChange={handleChange}
            placeholder="e.g. alex@example.com"
            className="w-full bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-lg px-3.5 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-teal-600 focus:border-teal-650 text-zinc-900 dark:text-zinc-150 transition-all"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-[11px] font-bold uppercase tracking-wider text-zinc-500">Phone Number</label>
          <input
            type="text"
            name="phone"
            value={personal.phone}
            onChange={handleChange}
            placeholder="e.g. +1 (555) 019-2834"
            className="w-full bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-lg px-3.5 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-teal-600 focus:border-teal-650 text-zinc-900 dark:text-zinc-150 transition-all"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-[11px] font-bold uppercase tracking-wider text-zinc-500">Location</label>
          <input
            type="text"
            name="location"
            value={personal.location}
            onChange={handleChange}
            placeholder="e.g. Sacramento, CA"
            className="w-full bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-lg px-3.5 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-teal-600 focus:border-teal-650 text-zinc-900 dark:text-zinc-150 transition-all"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-[11px] font-bold uppercase tracking-wider text-zinc-500">Website or Portfolio</label>
          <input
            type="url"
            name="website"
            value={personal.website}
            onChange={handleChange}
            placeholder="e.g. https://alexrivera.ag"
            className="w-full bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-lg px-3.5 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-teal-600 focus:border-teal-650 text-zinc-900 dark:text-zinc-150 transition-all"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-[11px] font-bold uppercase tracking-wider text-zinc-500">LinkedIn handle</label>
          <input
            type="text"
            name="linkedin"
            value={personal.linkedin}
            onChange={handleChange}
            placeholder="e.g. linkedin.com/in/alex"
            className="w-full bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-lg px-3.5 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-teal-600 focus:border-teal-650 text-zinc-900 dark:text-zinc-150 transition-all"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-[11px] font-bold uppercase tracking-wider text-zinc-500">GitHub handle</label>
          <input
            type="text"
            name="github"
            value={personal.github}
            onChange={handleChange}
            placeholder="e.g. github.com/alex"
            className="w-full bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-lg px-3.5 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-teal-600 focus:border-teal-650 text-zinc-900 dark:text-zinc-150 transition-all"
          />
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <div className="flex justify-between items-center">
          <label className="text-[11px] font-bold uppercase tracking-wider text-zinc-500">Professional Summary</label>
        </div>
        <textarea
          name="summary"
          value={personal.summary}
          onChange={handleChange}
          rows={5}
          placeholder="Briefly showcase your strongest accomplishments, expertise, and target objectives..."
          className="w-full bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-lg px-3.5 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-teal-600 focus:border-teal-650 text-zinc-900 dark:text-zinc-150 transition-all resize-y font-sans leading-relaxed"
        />
      </div>
    </div>
  );
}
