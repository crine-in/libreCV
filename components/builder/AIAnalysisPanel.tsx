"use client";

import React, { useState, useEffect } from "react";
import { useResumeStore } from "@/store/resumeStore";
import {
  Sparkles,
  X,
  Check,
  AlertTriangle,
  CheckCircle2,
  Info,
  FileText,
  TrendingUp,
  Upload,
  ArrowRight,
  RefreshCw,
  Zap,
  BookOpen,
  Search,
  CheckCircle,
  Brain
} from "lucide-react";
import { ScoreMetrics } from "@/lib/types";

// Interface for tailored bullet comparison results
interface TailoredBulletResult {
  experienceId: string;
  company: string;
  position: string;
  original: string;
  tailored: string;
  explanation: string;
}

interface TailorResponse {
  matchScore: number;
  missingKeywords: string[];
  suggestedBullets: TailoredBulletResult[];
}

interface AIAnalysisPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AIAnalysisPanel({ isOpen, onClose }: AIAnalysisPanelProps) {
  const { resume, setResume, updateExperience, updatePersonal } = useResumeStore();
  const [activeTab, setActiveTab] = useState<"ats" | "tailor" | "import">("ats");

  // Tab 1: ATS State
  const [atsLoading, setAtsLoading] = useState(false);
  const [atsMetrics, setAtsMetrics] = useState<ScoreMetrics | null>(null);
  const [appliedFixes, setAppliedFixes] = useState<Record<number, boolean>>({});

  // Tab 2: Tailor State
  const [jobDescription, setJobDescription] = useState("");
  const [tailorLoading, setTailorLoading] = useState(false);
  const [tailorResult, setTailorResult] = useState<TailorResponse | null>(null);
  const [appliedTailoredBullets, setAppliedTailoredBullets] = useState<Record<string, boolean>>({});

  // Tab 3: Importer State
  const [rawResumeText, setRawResumeText] = useState("");
  const [importLoading, setImportLoading] = useState(false);
  const [parsedPreview, setParsedPreview] = useState<any | null>(null);
  const [importStatus, setImportStatus] = useState<"idle" | "parsed" | "applied">("idle");

  // Load existing metrics from store on open
  useEffect(() => {
    if (isOpen && resume.scoreMetrics) {
      setAtsMetrics(resume.scoreMetrics);
    }
  }, [isOpen, resume.scoreMetrics]);

  if (!isOpen) return null;

  // TAB 1: Trigger ATS Analysis
  const handleAtsAnalysis = async () => {
    setAtsLoading(true);
    try {
      const response = await fetch("/api/ai/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content: resume.content })
      });

      if (!response.ok) throw new Error("ATS evaluation failed");

      const data = await response.json();
      setAtsMetrics(data);
      // Save it in the Zustand store
      useResumeStore.getState().setScoreMetrics(data);
      setAppliedFixes({}); // Reset applied fixes indicator state
    } catch (err) {
      console.error(err);
    } finally {
      setAtsLoading(false);
    }
  };

  // TAB 1: Apply suggested fix
  const handleApplyFix = (index: number, section: string, fixText: string) => {
    if (!fixText) return;

    if (section === "Summary") {
      updatePersonal({ summary: fixText });
      setAppliedFixes(prev => ({ ...prev, [index]: true }));
    } else if (section === "Personal Details") {
      // Intelligently parse email/phone fixes if suggested or update personal details
      if (fixText.includes("@")) {
        const emailMatch = fixText.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/);
        if (emailMatch) {
          updatePersonal({ email: emailMatch[0] });
        }
      }
      setAppliedFixes(prev => ({ ...prev, [index]: true }));
    } else {
      // General feedback instructions - show that user can apply manually in fields
      setAppliedFixes(prev => ({ ...prev, [index]: true }));
    }
  };

  // TAB 2: Job Description Tailoring
  const handleTailorResume = async () => {
    if (!jobDescription.trim()) return;

    setTailorLoading(true);
    try {
      const response = await fetch("/api/ai/tailor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          content: resume.content,
          jobDescription
        })
      });

      if (!response.ok) throw new Error("Tailoring process failed");

      const data = await response.json();
      setTailorResult(data);
      setAppliedTailoredBullets({}); // Reset bullet replacement indicator state
    } catch (err) {
      console.error(err);
    } finally {
      setTailorLoading(false);
    }
  };

  // TAB 2: Apply dynamic bullet replacement
  const handleApplyTailoredBullet = (expId: string, tailoredText: string) => {
    if (!expId || !tailoredText) return;
    updateExperience(expId, { description: tailoredText });
    setAppliedTailoredBullets(prev => ({ ...prev, [expId]: true }));
  };

  // TAB 3: Parse Resume
  const handleParseResume = async () => {
    if (!rawResumeText.trim()) return;

    setImportLoading(true);
    setImportStatus("idle");
    try {
      const response = await fetch("/api/ai/parse-resume", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: rawResumeText })
      });

      if (!response.ok) throw new Error("Parsing process failed");

      const data = await response.json();
      setParsedPreview(data.parsedResume);
      setImportStatus("parsed");
    } catch (err) {
      console.error(err);
    } finally {
      setImportLoading(false);
    }
  };

  // TAB 3: Overwrite builder with parsed resume content
  const handleInjectResume = () => {
    if (!parsedPreview) return;

    setResume({
      ...resume,
      content: parsedPreview
    });
    setImportStatus("applied");
  };

  // Circular progress SVG component
  const CircularProgress = ({ score, label, colorClass, size = 64 }: { score: number; label: string; colorClass: string; size?: number }) => {
    const radius = size * 0.4;
    const strokeWidth = size * 0.08;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (score / 100) * circumference;

    return (
      <div className="flex flex-col items-center gap-1.5 p-3.5 bg-zinc-50 dark:bg-zinc-900 rounded-xl border border-zinc-150 dark:border-zinc-800 shadow-2xs hover:shadow-xs transition-shadow">
        <div className="relative" style={{ width: size, height: size }}>
          <svg className="w-full h-full transform -rotate-90">
            {/* Background circle */}
            <circle
              className="text-zinc-200 dark:text-zinc-800"
              strokeWidth={strokeWidth}
              stroke="currentColor"
              fill="transparent"
              r={radius}
              cx={size / 2}
              cy={size / 2}
            />
            {/* Progress circle */}
            <circle
              className={`transition-all duration-1000 ease-out ${colorClass}`}
              strokeWidth={strokeWidth}
              strokeDasharray={circumference}
              strokeDashoffset={offset}
              strokeLinecap="round"
              stroke="currentColor"
              fill="transparent"
              r={radius}
              cx={size / 2}
              cy={size / 2}
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center font-extrabold text-sm text-zinc-800 dark:text-zinc-100">
            {score}%
          </div>
        </div>
        <span className="text-[10px] font-bold text-zinc-500 dark:text-zinc-400 text-center capitalize">{label}</span>
      </div>
    );
  };

  return (
    <div className="fixed inset-y-0 right-0 w-full max-w-xl bg-white dark:bg-zinc-950 border-l border-zinc-200 dark:border-zinc-800 shadow-2xl z-40 flex flex-col animate-slide-left font-sans no-print">
      {/* Header Panel */}
      <div className="px-5 py-4 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between bg-teal-50/40 dark:bg-teal-950/10">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-teal-600 text-white shadow-md shadow-teal-700/10 flex items-center justify-center">
            <Sparkles className="w-4 animate-pulse h-4" />
          </div>
          <div>
            <h3 className="text-sm font-extrabold text-zinc-900 dark:text-zinc-50 tracking-tight">AI Review & Tailor</h3>
            <p className="text-[10px] text-zinc-500 font-medium">ATS Audit, custom job tailoring & parsing</p>
          </div>
        </div>
        <button
          onClick={onClose}
          className="p-1.5 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-all cursor-pointer border border-transparent"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Elegant Nav Tabs */}
      <div className="flex border-b border-zinc-200 dark:border-zinc-800/80 px-2 bg-zinc-50 dark:bg-zinc-950/30">
        <button
          onClick={() => setActiveTab("ats")}
          className={`flex-1 py-3 text-xs font-bold text-center border-b-2 transition-all flex items-center justify-center gap-1.5 cursor-pointer
            ${activeTab === "ats"
              ? "border-teal-650 text-teal-700 dark:text-teal-400 font-extrabold"
              : "border-transparent text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200"}`}
        >
          <Zap className="w-3.5 h-3.5" />
          ATS Audit
        </button>
        <button
          onClick={() => setActiveTab("tailor")}
          className={`flex-1 py-3 text-xs font-bold text-center border-b-2 transition-all flex items-center justify-center gap-1.5 cursor-pointer
            ${activeTab === "tailor"
              ? "border-teal-650 text-teal-700 dark:text-teal-400 font-extrabold"
              : "border-transparent text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200"}`}
        >
          <TrendingUp className="w-3.5 h-3.5" />
          Tailor Resume
        </button>
        <button
          onClick={() => setActiveTab("import")}
          className={`flex-1 py-3 text-xs font-bold text-center border-b-2 transition-all flex items-center justify-center gap-1.5 cursor-pointer
            ${activeTab === "import"
              ? "border-teal-650 text-teal-700 dark:text-teal-400 font-extrabold"
              : "border-transparent text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200"}`}
        >
          <Upload className="w-3.5 h-3.5" />
          Resume Importer
        </button>
      </div>

      {/* Main Container Content */}
      <div className="flex-1 overflow-y-auto p-5">

        {/* TAB 1: ATS AUDIT PANEL */}
        {activeTab === "ats" && (
          <div className="space-y-6 animate-fade-in">
            {/* Header info */}
            <div className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed bg-zinc-50 dark:bg-zinc-900/40 p-4 rounded-xl border border-zinc-150 dark:border-zinc-850">
              ⚡ Evaluate your resume formatting, keywords, readability and accomplishment impact scores.
              Get actionable feedback tailored explicitly to your sector.
            </div>

            {/* Top Score Rings */}
            {atsMetrics ? (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <CircularProgress score={atsMetrics.atsScore} label="ATS Compatibility" colorClass="text-teal-600" />
                <CircularProgress score={atsMetrics.readabilityScore} label="Readability" colorClass="text-emerald-600" />
                <CircularProgress score={atsMetrics.impactScore} label="Achievement Impact" colorClass="text-amber-500" />
                <CircularProgress score={atsMetrics.completenessScore} label="Completeness" colorClass="text-indigo-500" />
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-10 bg-zinc-50/50 dark:bg-zinc-900/10 border border-dashed border-zinc-200 dark:border-zinc-800 rounded-xl">
                <Brain className="w-12 h-12 text-zinc-300 dark:text-zinc-700 mb-2.5" />
                <p className="text-xs text-zinc-500 dark:text-zinc-400 font-semibold mb-4 text-center">Resume score has not been computed yet</p>
                <button
                  onClick={handleAtsAnalysis}
                  disabled={atsLoading}
                  className="px-5 py-2.5 bg-teal-700 hover:bg-teal-800 text-white font-bold text-xs rounded-xl shadow-md shadow-teal-700/10 cursor-pointer flex items-center gap-1.5 transition-colors"
                >
                  <Sparkles className="w-4 h-4 text-amber-300 fill-amber-300" />
                  Analyze Resume
                </button>
              </div>
            )}

            {/* Feedback Detail items */}
            {atsMetrics && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">Detailed Feedback Audit ({atsMetrics.feedback.length})</h4>
                  <button
                    onClick={handleAtsAnalysis}
                    disabled={atsLoading}
                    className="text-[10px] font-bold text-teal-700 hover:text-teal-800 dark:text-teal-400 dark:hover:text-teal-300 flex items-center gap-1 cursor-pointer transition-colors"
                  >
                    <RefreshCw className={`w-3 h-3 ${atsLoading ? "animate-spin" : ""}`} />
                    Re-Audit Resume
                  </button>
                </div>

                <div className="space-y-3">
                  {atsMetrics.feedback.map((item, index) => {
                    const isApplied = appliedFixes[index];
                    const isStrength = item.type === "strength";
                    const isWarning = item.type === "warning";

                    return (
                      <div
                        key={index}
                        className={`p-4 rounded-xl border transition-all flex flex-col gap-3
                          ${isStrength
                            ? "bg-emerald-50/10 border-emerald-250/20 dark:border-emerald-950/20"
                            : isWarning
                              ? "bg-amber-50/10 border-amber-250/20 dark:border-amber-950/20"
                              : "bg-teal-50/10 border-teal-250/20 dark:border-teal-950/20"}`}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex items-center gap-2">
                            {isStrength ? (
                              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                            ) : isWarning ? (
                              <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0" />
                            ) : (
                              <Info className="w-4 h-4 text-teal-600 shrink-0" />
                            )}
                            <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-wide">
                              {item.section}
                            </span>
                          </div>
                          <span className={`text-[9px] font-extrabold uppercase px-1.5 py-0.5 rounded
                            ${isStrength
                              ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-450"
                              : isWarning
                                ? "bg-amber-500/10 text-amber-500 dark:text-amber-450"
                                : "bg-teal-500/10 text-teal-605 dark:text-teal-450"}`}
                          >
                            {item.type}
                          </span>
                        </div>

                        <p className="text-xs text-zinc-700 dark:text-zinc-350 leading-relaxed font-semibold">
                          {item.message}
                        </p>

                        {/* Suggestion Fix Block */}
                        {item.suggestedFix && (
                          <div className="mt-1 bg-zinc-50 dark:bg-zinc-900/60 p-3 rounded-lg border border-zinc-150 dark:border-zinc-800 space-y-2.5">
                            <span className="text-[9px] font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400 block">Suggested Optimization:</span>
                            <p className="text-xs font-serif italic text-zinc-700 dark:text-zinc-300 leading-relaxed font-medium">
                              "{item.suggestedFix}"
                            </p>

                            {/* Actions to apply */}
                            <div className="flex justify-end pt-1">
                              {isApplied ? (
                                <span className="flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-wide text-emerald-600 bg-emerald-50 dark:bg-emerald-950/20 px-2 py-0.5 rounded">
                                  <Check className="w-3 h-3" />
                                  Applied successfully
                                </span>
                              ) : (
                                <button
                                  onClick={() => handleApplyFix(index, item.section, item.suggestedFix!)}
                                  className="flex items-center gap-1.5 px-3 py-1 bg-teal-700 hover:bg-teal-800 text-white text-[10px] font-bold rounded-lg cursor-pointer transition-colors shadow-sm shadow-teal-700/5"
                                >
                                  <Check className="w-3 h-3" />
                                  Apply Fix
                                </button>
                              )}
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 2: JOB DESCRIPTION TAILOR PANEL */}
        {activeTab === "tailor" && (
          <div className="space-y-6 animate-fade-in">
            {/* Context Header */}
            <div className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed bg-zinc-50 dark:bg-zinc-900/40 p-4 rounded-xl border border-zinc-150 dark:border-zinc-850">
              💡 Paste the target job description below. The AI will calculate a match rating, identify missing critical sector-compliant keywords, and suggest targeted bullet point enhancements.
            </div>

            {/* Input Job Description Textarea */}
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">Target Job Description</label>
              <textarea
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
                placeholder="Paste the full job posting, duties, skills, or expectations here..."
                rows={6}
                className="w-full bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-850 rounded-xl p-3 text-xs focus:outline-none focus:ring-1 focus:ring-teal-650 focus:border-teal-650 text-zinc-900 dark:text-zinc-100 transition-all resize-none leading-relaxed"
              />
              <div className="flex justify-end pt-1">
                <button
                  onClick={handleTailorResume}
                  disabled={tailorLoading || !jobDescription.trim()}
                  className="px-5 py-2.5 bg-teal-700 hover:bg-teal-800 disabled:opacity-50 text-white font-bold text-xs rounded-xl shadow-md shadow-teal-700/10 cursor-pointer flex items-center gap-1.5 transition-colors"
                >
                  {tailorLoading ? (
                    <>
                      <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                      Optimizing Experience...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-3.5 h-3.5 text-amber-300 fill-amber-300" />
                      Analyze & Tailor CV
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Results Tailor block */}
            {tailorResult && (
              <div className="space-y-6 pt-4 border-t border-zinc-100 dark:border-zinc-900/60">

                {/* Score and Keywords */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center bg-zinc-50/50 dark:bg-zinc-900/20 p-4 border border-zinc-150 dark:border-zinc-800 rounded-xl">
                  {/* Round Match Ring */}
                  <div className="flex flex-col items-center justify-center p-2 border-r border-zinc-200 dark:border-zinc-800 md:col-span-1">
                    <div className="relative w-16 h-16">
                      <svg className="w-full h-full transform -rotate-90">
                        <circle
                          className="text-zinc-200 dark:text-zinc-800"
                          strokeWidth="4"
                          stroke="currentColor"
                          fill="transparent"
                          r="26"
                          cx="32"
                          cy="32"
                        />
                        <circle
                          className="text-teal-600 transition-all duration-1000 ease-out"
                          strokeWidth="4"
                          strokeDasharray="163.3"
                          strokeDashoffset={163.3 - (tailorResult.matchScore / 100) * 163.3}
                          strokeLinecap="round"
                          stroke="currentColor"
                          fill="transparent"
                          r="26"
                          cx="32"
                          cy="32"
                        />
                      </svg>
                      <div className="absolute inset-0 flex items-center justify-center font-extrabold text-sm text-zinc-800 dark:text-zinc-100">
                        {tailorResult.matchScore}%
                      </div>
                    </div>
                    <span className="text-[10px] font-bold text-zinc-500 uppercase mt-1 tracking-tight">Job Match Score</span>
                  </div>

                  {/* Missing Keywords tags */}
                  <div className="md:col-span-2 space-y-2">
                    <span className="text-[9px] font-bold uppercase tracking-wider text-zinc-400">Missing Critical Keywords found:</span>
                    <div className="flex flex-wrap gap-1">
                      {tailorResult.missingKeywords.map((word, wIdx) => (
                        <span
                          key={wIdx}
                          className="text-[10px] font-semibold text-teal-800 dark:text-teal-400 bg-teal-50 dark:bg-teal-950/20 px-2 py-0.5 rounded-lg border border-teal-500/10"
                        >
                          + {word}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Suggested tailored bullets */}
                <div className="space-y-4">
                  <h4 className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">Proposed Experience Enhancements</h4>

                  <div className="space-y-4">
                    {tailorResult.suggestedBullets.map((bullet, idx) => {
                      const isApplied = appliedTailoredBullets[bullet.experienceId];

                      return (
                        <div key={idx} className="p-4 rounded-xl border border-zinc-200 dark:border-zinc-850/80 bg-white dark:bg-zinc-950 shadow-2xs space-y-4">
                          {/* Role Heading */}
                          <div className="flex justify-between items-start border-b border-zinc-100 dark:border-zinc-900 pb-2">
                            <div>
                              <h5 className="text-xs font-bold text-zinc-900 dark:text-zinc-100">{bullet.company}</h5>
                              <p className="text-[10px] text-zinc-500 font-semibold">{bullet.position}</p>
                            </div>
                            <span className="text-[8px] font-bold uppercase tracking-wider bg-teal-500/10 text-teal-700 px-1.5 py-0.5 rounded">
                              Tailored Draft
                            </span>
                          </div>

                          {/* Comparative View */}
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                            {/* Before */}
                            <div className="space-y-1">
                              <span className="text-[9px] font-extrabold uppercase text-zinc-400 block">Original description</span>
                              <div className="text-[11px] text-zinc-500 whitespace-pre-line bg-zinc-50 dark:bg-zinc-900/35 p-3 rounded-lg border border-zinc-150 dark:border-zinc-900/60 leading-relaxed font-semibold">
                                {bullet.original}
                              </div>
                            </div>

                            {/* After */}
                            <div className="space-y-1">
                              <span className="text-[9px] font-extrabold uppercase text-teal-650 block">AI Recommended rewrite</span>
                              <div className="text-[11px] text-zinc-850 dark:text-zinc-200 whitespace-pre-line bg-teal-50/15 dark:bg-teal-950/10 p-3 rounded-lg border border-teal-500/10 leading-relaxed font-serif font-medium italic">
                                {bullet.tailored}
                              </div>
                            </div>
                          </div>

                          {/* Logic and Action */}
                          <div className="pt-2 border-t border-zinc-100 dark:border-zinc-900/60 flex flex-col md:flex-row md:items-center justify-between gap-3">
                            <div className="text-[10px] text-zinc-500 leading-relaxed md:max-w-md font-medium">
                              💡 <span className="font-bold text-zinc-700 dark:text-zinc-400">Analysis:</span> {bullet.explanation}
                            </div>

                            <div className="shrink-0 flex justify-end">
                              {isApplied ? (
                                <span className="flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-wide text-emerald-600 bg-emerald-50 dark:bg-emerald-950/20 px-2.5 py-1 rounded-lg">
                                  <Check className="w-3.5 h-3.5" />
                                  Replaced
                                </span>
                              ) : (
                                <button
                                  onClick={() => handleApplyTailoredBullet(bullet.experienceId, bullet.tailored)}
                                  className="flex items-center gap-1 px-3 py-1.5 bg-teal-700 hover:bg-teal-800 text-white text-[10.5px] font-bold rounded-lg cursor-pointer transition-colors shadow-sm shadow-teal-700/10"
                                >
                                  Apply Rewrite
                                  <ArrowRight className="w-3 h-3 ml-0.5" />
                                </button>
                              )}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 3: RESUME IMPORTER */}
        {activeTab === "import" && (
          <div className="space-y-6 animate-fade-in">
            {/* Explanatory banner */}
            <div className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed bg-zinc-50 dark:bg-zinc-900/40 p-4 rounded-xl border border-zinc-150 dark:border-zinc-850">
              📋 Paste raw text copied from your existing resume, or upload a plain text/markdown file.
              The Gemini engine will parse details, structure it conforming strictly to professional CV schemas, and inject it straight into the builder!
            </div>

            {/* Input textarea */}
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">Copy-Paste Raw CV Text</label>
              <textarea
                value={rawResumeText}
                onChange={(e) => setRawResumeText(e.target.value)}
                placeholder="John Doe&#10;john.doe@email.com&#10;EXPERIENCE...&#10;valley Green Farms - Operations lead..."
                rows={10}
                className="w-full bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-850 rounded-xl p-3.5 text-xs focus:outline-none focus:ring-1 focus:ring-teal-650 focus:border-teal-650 text-zinc-900 dark:text-zinc-100 transition-all resize-none leading-relaxed font-mono"
              />

              {/* Parse Action Button */}
              <div className="flex justify-end pt-1">
                <button
                  onClick={handleParseResume}
                  disabled={importLoading || !rawResumeText.trim()}
                  className="px-5 py-2.5 bg-teal-700 hover:bg-teal-800 disabled:opacity-50 text-white font-bold text-xs rounded-xl shadow-md shadow-teal-700/10 cursor-pointer flex items-center gap-1.5 transition-colors"
                >
                  {importLoading ? (
                    <>
                      <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                      Parsing Text...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-3.5 h-3.5 text-amber-300 fill-amber-300" />
                      Parse with AI
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Parsing Results Previews */}
            {parsedPreview && (
              <div className="space-y-4 pt-4 border-t border-zinc-100 dark:border-zinc-900/60 animate-fade-in">
                <h4 className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">Extracted Schema Preview</h4>

                {/* Profile Extracted Fields */}
                <div className="p-4 rounded-xl border border-zinc-150 dark:border-zinc-800/80 bg-zinc-50/50 dark:bg-zinc-900/30 grid grid-cols-2 gap-4">
                  <div className="space-y-0.5">
                    <span className="text-[9px] text-zinc-450 uppercase font-bold block">Candidate Name:</span>
                    <span className="text-xs font-bold text-zinc-800 dark:text-zinc-200">{parsedPreview.personal?.fullName || "Not found"}</span>
                  </div>
                  <div className="space-y-0.5">
                    <span className="text-[9px] text-zinc-450 uppercase font-bold block">Target Title:</span>
                    <span className="text-xs font-bold text-zinc-800 dark:text-zinc-200 truncate block">{parsedPreview.personal?.title || "Not found"}</span>
                  </div>
                  <div className="space-y-0.5">
                    <span className="text-[9px] text-zinc-450 uppercase font-bold block">Contact Email:</span>
                    <span className="text-xs font-bold text-zinc-800 dark:text-zinc-200">{parsedPreview.personal?.email || "Not found"}</span>
                  </div>
                  <div className="space-y-0.5">
                    <span className="text-[9px] text-zinc-450 uppercase font-bold block">Experience Items:</span>
                    <span className="text-xs font-bold text-zinc-800 dark:text-zinc-200">{parsedPreview.experience?.length || 0} extracted roles</span>
                  </div>
                </div>

                {/* Apply/Inject Action */}
                <div className="flex justify-center pt-2">
                  {importStatus === "applied" ? (
                    <div className="w-full flex items-center justify-center gap-1.5 py-3.5 bg-emerald-50 dark:bg-emerald-950/20 text-emerald-700 text-xs font-bold rounded-xl border border-emerald-500/10">
                      <CheckCircle className="w-4 h-4" />
                      Resume populated into builder editor successfully!
                    </div>
                  ) : (
                    <button
                      onClick={handleInjectResume}
                      className="w-full flex items-center justify-center gap-1.5 py-3 bg-teal-700 hover:bg-teal-800 text-white font-extrabold text-xs rounded-xl shadow-md shadow-teal-700/15 cursor-pointer transition-colors"
                    >
                      <Zap className="w-4 h-4 text-amber-300 fill-amber-300" />
                      Populate & Replace Current Builder Content
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Footer Info */}
      <div className="p-4 border-t border-zinc-200 dark:border-zinc-800 text-[10px] text-zinc-400 text-center font-medium bg-zinc-50 dark:bg-zinc-950/50">
        LibreCV Premium Sector-Aware AI engine Powered by Gemini 1.5.
      </div>
    </div>
  );
}
