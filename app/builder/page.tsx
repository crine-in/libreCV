"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useResumeStore } from "@/store/resumeStore";
import { supabase, mockDb, isSupabaseConfigured } from "@/lib/supabase";
import PersonalEditor from "@/components/builder/PersonalEditor";
import ExperienceEditor from "@/components/builder/ExperienceEditor";
import EducationEditor from "@/components/builder/EducationEditor";
import ProjectsEditor from "@/components/builder/ProjectsEditor";
import SkillsEditor from "@/components/builder/SkillsEditor";
import LanguagesEditor from "@/components/builder/LanguagesEditor";
import CustomSectionsEditor from "@/components/builder/CustomSectionsEditor";
import PreviewContainer from "@/components/preview/PreviewContainer";
import PromptGuidance from "@/components/builder/PromptGuidance";
import AIAnalysisPanel from "@/components/builder/AIAnalysisPanel";

// DnD Kit Imports
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
  useSortable
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

// Icons
import {
  User,
  Briefcase,
  GraduationCap,
  FolderGit2,
  ListChecks,
  Languages as LanguagesIcon,
  Sliders,
  Undo2,
  Redo2,
  Printer,
  Sparkles,
  FileText,
  ChevronDown,
  Palette,
  Eye,
  Edit3,
  Moon,
  Sun,
  Layout,
  RefreshCw,
  Plus,
  X,
  GripVertical,
  Save,
  Loader2
} from "lucide-react";

// Sortable item wrapper for navigation items
interface SortableNavItemProps {
  item: { id: string; label: string; icon: any };
  activeSection: string;
  setActiveSection: (id: string) => void;
}

function SortableNavItem({ item, activeSection, setActiveSection }: SortableNavItemProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging
  } = useSortable({ id: item.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.4 : 1
  };

  const Icon = item.icon;
  const isActive = activeSection === item.id;

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg text-xs font-semibold tracking-tight transition-all group/nav border select-none
        ${isActive
          ? "bg-teal-500/10 dark:bg-teal-500/20 text-teal-700 dark:text-teal-400 shadow-2xs border-teal-500/20 font-bold"
          : "border-transparent text-zinc-650 dark:text-zinc-400 hover:bg-zinc-100/50 dark:hover:bg-zinc-850/60"}`}
    >
      <button
        type="button"
        onClick={() => setActiveSection(item.id)}
        className="flex-1 flex items-center gap-3 text-left cursor-pointer"
      >
        <Icon className={`w-4 h-4 transition-transform group-hover/nav:scale-105 ${isActive ? "text-teal-705 dark:text-teal-400" : "text-zinc-400 group-hover/nav:text-zinc-600 dark:group-hover/nav:text-zinc-300"}`} />
        <span className="hidden md:inline truncate">{item.label}</span>
      </button>

      {/* Grip handle for drag and drop */}
      <div
        {...attributes}
        {...listeners}
        className="p-1 cursor-grab active:cursor-grabbing text-zinc-300 hover:text-zinc-450 dark:text-zinc-700 dark:hover:text-zinc-550 rounded shrink-0 no-print flex items-center justify-center opacity-0 group-hover/nav:opacity-100 transition-opacity"
      >
        <GripVertical className="w-3.5 h-3.5" />
      </div>
    </div>
  );
}

export default function BuilderPage() {
  const router = useRouter();
  const {
    resume,
    activeSection,
    setActiveSection,
    updateTitle,
    updateThemeConfig,
    undo,
    redo,
    history,
    historyIndex
  } = useResumeStore();

  const [customColor, setCustomColor] = useState(resume.themeConfig.primaryColor);
  const [templateDropdownOpen, setTemplateDropdownOpen] = useState(false);
  const [themePanelOpen, setThemePanelOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [newCustomSecTitle, setNewCustomSecTitle] = useState("");
  const [showAddCustomModal, setShowAddCustomModal] = useState(false);
  const [aiPanelOpen, setAiPanelOpen] = useState(false);

  // Save status indicator
  const [savingStatus, setSavingStatus] = useState<"saved" | "saving" | "error" | "unsaved">("saved");
  const [user, setUser] = useState<any>(null);
  const [lastSavedResume, setLastSavedResume] = useState<string>("");
  const [isExporting, setIsExporting] = useState(false);

  // Quick preset colors
  const colorPresets = [
    { name: "Modern Teal", hex: "#0f766e" },
    { name: "Executive Indigo", hex: "#4f46e5" },
    { name: "Classic Green", hex: "#059669" },
    { name: "Bold Crimson", hex: "#dc2626" },
    { name: "Warm Amber", hex: "#d97706" },
    { name: "Minimal Slate", hex: "#475569" },
    { name: "Creative Violet", hex: "#7c3aed" }
  ];

  // Fonts
  const fonts = [
    { key: "sans", name: "Modern (Inter)" },
    { key: "serif", name: "Classic (Merriweather)" },
    { key: "mono", name: "Technical (Fira Code)" }
  ];

  // Spacing
  const spacings = [
    { key: "compact", name: "Compact (fits more on one page)" },
    { key: "normal", name: "Balanced (standard)" },
    { key: "loose", name: "Spacious (easier to read)" }
  ];

  // Font Sizes
  const fontSizes = [
    { key: "small", name: "Small" },
    { key: "medium", name: "Medium (recommended)" },
    { key: "large", name: "Large" }
  ];

  // Sensors for Drag & Drop reordering
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8, // Avoid triggering drag during accidental small clicks
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  // Load User details
  useEffect(() => {
    if (isSupabaseConfigured && supabase) {
      supabase.auth.getSession().then(({ data: { session } }) => {
        if (session) {
          setUser(session.user);
        } else {
          const demoUser = localStorage.getItem("librecv_demo_user");
          if (demoUser) {
            setUser(JSON.parse(demoUser));
          }
        }
      });
    } else {
      const demoUser = localStorage.getItem("librecv_demo_user");
      if (demoUser) {
        setUser(JSON.parse(demoUser));
      }
    }
  }, []);

  // Save action execution
  const handleSave = async () => {
    if (!resume) return;

    setSavingStatus("saving");
    try {
      const resumeData = {
        id: resume.id || "sandbox",
        user_id: user?.id || null,
        title: resume.title,
        template_slug: resume.templateSlug,
        theme_config: resume.themeConfig,
        content: resume.content,
        section_order: resume.sectionOrder,
        is_published: resume.isPublished,
        updated_at: new Date().toISOString()
      };

      if (isSupabaseConfigured && supabase && user?.id && resume.id && !resume.id.startsWith("sandbox")) {
        const { error } = await supabase
          .from("resumes")
          .upsert([resumeData]);

        if (error) throw error;
      } else {
        // Sync fallback to mock database
        await mockDb.saveResume(resumeData);
      }

      setLastSavedResume(JSON.stringify(resume));
      setSavingStatus("saved");
    } catch (err) {
      console.error("Save failed:", err);
      setSavingStatus("error");
    }
  };

  // Compare current resume with last saved state to determine dirty/unsaved status
  useEffect(() => {
    if (!resume) return;

    const resumeStr = JSON.stringify(resume);

    // Set initial saved baseline if not set yet
    if (!lastSavedResume) {
      setLastSavedResume(resumeStr);
      setSavingStatus("saved");
      return;
    }

    if (savingStatus === "saving") return;

    if (resumeStr === lastSavedResume) {
      setSavingStatus("saved");
    } else {
      setSavingStatus("unsaved");
    }
  }, [resume, lastSavedResume, savingStatus]);

  // Keep a ref of handleSave to avoid re-binding keydown event listener unnecessarily
  const handleSaveRef = React.useRef(handleSave);
  useEffect(() => {
    handleSaveRef.current = handleSave;
  });

  // CTRL+S / CMD+S Keyboard Shortcut Save Trigger
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "s") {
        e.preventDefault();
        handleSaveRef.current();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const handlePresetColorClick = (hex: string) => {
    setCustomColor(hex);
    updateThemeConfig({ primaryColor: hex });
  };

  const handleCustomColorChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setCustomColor(val);
    updateThemeConfig({ primaryColor: val });
  };

  const handleAddCustomSection = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCustomSecTitle.trim()) return;
    useResumeStore.getState().addCustomSection(newCustomSecTitle);
    setNewCustomSecTitle("");
    setShowAddCustomModal(false);
    setActiveSection("customSections");
  };

  const renderActiveEditor = () => {
    switch (activeSection) {
      case "personal":
        return <PersonalEditor />;
      case "experience":
        return <ExperienceEditor />;
      case "education":
        return <EducationEditor />;
      case "projects":
        return <ProjectsEditor />;
      case "skills":
        return <SkillsEditor />;
      case "languages":
        return <LanguagesEditor />;
      case "customSections":
        return <CustomSectionsEditor />;
      default:
        if (activeSection.startsWith("custom-")) {
          return <CustomSectionsEditor />;
        }
        return <PersonalEditor />;
    }
  };

  // Base list of navigation items mapping to layout sections
  const staticNavigationItems = [
    { id: "personal", label: "Contact Info", icon: User },
    { id: "experience", label: "Work Experience", icon: Briefcase },
    { id: "education", label: "Education", icon: GraduationCap },
    { id: "projects", label: "Projects", icon: FolderGit2 },
    { id: "skills", label: "Skills", icon: ListChecks },
    { id: "languages", label: "Languages", icon: LanguagesIcon },
    { id: "customSections", label: "Custom Sections", icon: Sliders }
  ];

  // Merge static section definitions with any new custom list sections
  const getNavigationItems = () => {
    const customSecs = resume.content.customSections || [];
    const items = [...staticNavigationItems];

    // Replace customSections with detailed titles if any exist
    if (customSecs.length > 0) {
      // Remove generic customSections nav
      const filtered = items.filter(x => x.id !== "customSections");
      // Add detailed custom list item nodes
      customSecs.forEach(sec => {
        filtered.push({
          id: `custom-${sec.id}`,
          label: sec.title || "Custom Section",
          icon: Sliders
        });
      });
      return filtered;
    }
    return items;
  };

  const navigationItems = getNavigationItems();

  // Sort navigation items based on the stored resume.sectionOrder mapping!
  const getSortedNavigationItems = () => {
    const order = resume.sectionOrder || [];
    return [...navigationItems].sort((a, b) => {
      // Map custom keys (like custom-cust-1) to base generic order key
      const keyA = a.id.startsWith("custom-") ? "customSections" : a.id;
      const keyB = b.id.startsWith("custom-") ? "customSections" : b.id;

      const indexA = order.indexOf(keyA);
      const indexB = order.indexOf(keyB);
      return indexA - indexB;
    });
  };

  const sortedNavigationItems = getSortedNavigationItems();

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      // Map sortable elements back to internal section keys
      const activeKey = active.id.toString().startsWith("custom-") ? "customSections" : active.id.toString();
      const overKey = over.id.toString().startsWith("custom-") ? "customSections" : over.id.toString();

      const oldIndex = resume.sectionOrder.indexOf(activeKey);
      const newIndex = resume.sectionOrder.indexOf(overKey);

      if (oldIndex !== -1 && newIndex !== -1) {
        const updatedOrder = arrayMove(resume.sectionOrder, oldIndex, newIndex);
        useResumeStore.getState().setSectionOrder(updatedOrder);
      }
    }
  };

  const handlePrint = async () => {
    if (!resume) return;
    setIsExporting(true);
    try {
      const response = await fetch("/api/export-pdf", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ resume }),
      });

      if (!response.ok) {
        throw new Error("Failed to generate PDF");
      }

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `${resume.title || "resume"}.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (err) {
      console.error("PDF Export failed, falling back to local print:", err);
      window.print();
    } finally {
      setIsExporting(false);
    }
  };

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
    if (!isDarkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  };

  return (
    <div className={`flex flex-col min-h-screen bg-zinc-50 dark:bg-zinc-950 transition-colors duration-200`}>
      {/* Premium Builder Header */}
      <header className="sticky top-0 z-30 flex items-center justify-between px-6 py-3.5 bg-white dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800/85 shadow-xs no-print select-none">

        {/* Brand logo, Dashboard backlink & Editable title */}
        <div className="flex items-center gap-4">
          <Link
            href="/dashboard"
            className="flex items-center gap-1 text-xs text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200 transition-colors mr-1.5 font-bold"
          >
            ← Dashboard
          </Link>

          <div className="h-4 w-px bg-zinc-200 dark:bg-zinc-800" />

          <input
            type="text"
            value={resume.title}
            onChange={(e) => updateTitle(e.target.value)}
            className="bg-transparent font-bold text-sm text-zinc-800 dark:text-zinc-250 border-b border-transparent hover:border-zinc-300 dark:hover:border-zinc-700 focus:border-teal-750 focus:outline-none px-1 py-0.5 w-44 md:w-56 transition-all"
            title="Rename Resume"
          />

          {/* Dynamic badge indicators for manual saving */}
          {savingStatus === "saving" && (
            <span className="flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-wider text-teal-650 bg-teal-50 dark:bg-teal-950/20 px-2.5 py-1 rounded-md border border-teal-550/10 animate-pulse">
              <Loader2 className="w-2.5 h-2.5 animate-spin text-teal-700 dark:text-teal-400" />
              Saving...
            </span>
          )}
          {savingStatus === "saved" && (
            <span className="flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-wider text-emerald-600 bg-emerald-50 dark:bg-emerald-950/20 px-2.5 py-1 rounded-md border border-emerald-500/10">
              ✓ Saved
            </span>
          )}
          {savingStatus === "unsaved" && (
            <span className="flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-wider text-amber-600 bg-amber-50 dark:bg-amber-950/20 px-2.5 py-1 rounded-md border border-amber-500/10">
              ● Unsaved changes
            </span>
          )}
          {savingStatus === "error" && (
            <span className="flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-wider text-red-500 bg-red-50 dark:bg-red-950/20 px-2.5 py-1 rounded-md border border-red-500/10 animate-pulse">
              ⚠ Error Saving
            </span>
          )}
        </div>

        {/* Action center (Template switcher, colors, theme variables, print, undo/redo) */}
        <div className="flex items-center gap-2">
          {/* Undo/Redo */}
          <div className="flex items-center bg-zinc-100 dark:bg-zinc-800 rounded-lg p-0.5">
            <button
              onClick={undo}
              disabled={historyIndex <= 0}
              className="p-1.5 rounded-md hover:bg-white dark:hover:bg-zinc-700 text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-100 disabled:opacity-40 disabled:hover:bg-transparent transition-all cursor-pointer"
              title="Undo change"
            >
              <Undo2 className="w-4 h-4" />
            </button>
            <button
              onClick={redo}
              disabled={historyIndex >= history.length - 1}
              className="p-1.5 rounded-md hover:bg-white dark:hover:bg-zinc-700 text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-100 disabled:opacity-40 disabled:hover:bg-transparent transition-all cursor-pointer"
              title="Redo change"
            >
              <Redo2 className="w-4 h-4" />
            </button>
          </div>

          {/* Template Select Dropdown */}
          <div className="relative">
            <button
              onClick={() => {
                setTemplateDropdownOpen(!templateDropdownOpen);
                setThemePanelOpen(false);
              }}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-700 dark:text-zinc-200 text-xs font-bold rounded-lg transition-all cursor-pointer"
            >
              <Layout className="w-3.5 h-3.5 text-teal-700 dark:text-teal-400" />
              <span className="capitalize">{resume.templateSlug} Template</span>
              <ChevronDown className="w-3 h-3 text-zinc-400" />
            </button>

            {templateDropdownOpen && (
              <div className="absolute right-0 mt-1.5 w-52 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl shadow-xl z-50 p-2 animate-fade-in">
                <div className="text-[9px] font-bold text-zinc-400 px-2 py-1 uppercase tracking-wider">Select Style Template</div>
                <div className="space-y-0.5 mt-1">
                  {[
                    { slug: "minimal", name: "Classic Minimalist", desc: "Clean & timeless professional layout" },
                    { slug: "developer", name: "Technical / Monospace", desc: "Monospace elements built for tech & engineering" },
                    { slug: "corporate", name: "Executive Corporate", desc: "Sleek, rigid layouts optimized for business & leadership" },
                    { slug: "creative", name: "Creative Editorial", desc: "Distinct typography & styling for creative roles" },
                    { slug: "startup", name: "Modern Startup", desc: "Bold headers, clean borders & fresh design" }
                  ].map((temp) => (
                    <button
                      key={temp.slug}
                      onClick={() => {
                        useResumeStore.setState({ resume: { ...resume, templateSlug: temp.slug } });
                        setTemplateDropdownOpen(false);
                      }}
                      className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs transition-all flex flex-col gap-0.5 hover:bg-zinc-50 dark:hover:bg-zinc-850 cursor-pointer
                        ${resume.templateSlug === temp.slug ? "bg-teal-500/10 dark:bg-teal-500/20 text-teal-850 dark:text-teal-400 font-bold" : "text-zinc-700 dark:text-zinc-300"}`}
                    >
                      <span>{temp.name}</span>
                      <span className="text-[10px] text-zinc-400 font-normal truncate">{temp.desc}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Theme customizer trigger */}
          <div className="relative">
            <button
              onClick={() => {
                setThemePanelOpen(!themePanelOpen);
                setTemplateDropdownOpen(false);
              }}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-700 dark:text-zinc-200 text-xs font-bold rounded-lg transition-all cursor-pointer"
            >
              <Palette className="w-3.5 h-3.5 text-teal-700 dark:text-teal-400" />
              Theme Settings
              <ChevronDown className="w-3 h-3 text-zinc-400" />
            </button>

            {themePanelOpen && (
              <div className="absolute right-0 mt-1.5 w-72 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl shadow-xl z-50 p-4 animate-fade-in space-y-4">
                {/* Primary color selection */}
                <div className="space-y-2">
                  <div className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider">Primary Accent Color</div>
                  <div className="grid grid-cols-7 gap-1.5">
                    {colorPresets.map((preset) => (
                      <button
                        key={preset.hex}
                        onClick={() => handlePresetColorClick(preset.hex)}
                        className={`w-6 h-6 rounded-full border transition-all cursor-pointer hover:scale-110 flex items-center justify-center`}
                        style={{
                          backgroundColor: preset.hex,
                          borderColor: resume.themeConfig.primaryColor === preset.hex ? "white" : "transparent",
                          boxShadow: resume.themeConfig.primaryColor === preset.hex ? "0 0 0 2px var(--primary)" : "none"
                        }}
                        title={preset.name}
                      />
                    ))}
                  </div>
                  {/* Custom color input */}
                  <div className="flex items-center gap-2 mt-2 pt-2 border-t border-zinc-100 dark:border-zinc-800">
                    <span className="text-[10px] text-zinc-500 font-semibold uppercase">Or Custom hex:</span>
                    <input
                      type="color"
                      value={customColor}
                      onChange={handleCustomColorChange}
                      className="w-6 h-6 rounded-md border-0 p-0 cursor-pointer overflow-hidden bg-transparent"
                    />
                    <input
                      type="text"
                      value={customColor}
                      onChange={handleCustomColorChange}
                      placeholder="#0f766e"
                      className="flex-1 bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded px-2 py-0.5 text-xs text-zinc-800 dark:text-zinc-200 focus:outline-none"
                    />
                  </div>
                </div>

                {/* Font selector */}
                <div className="space-y-2 pt-2 border-t border-zinc-100 dark:border-zinc-800">
                  <div className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider">Typography Family</div>
                  <div className="grid grid-cols-3 gap-1">
                    {fonts.map((f) => (
                      <button
                        key={f.key}
                        onClick={() => updateThemeConfig({ fontFamily: f.key as any })}
                        className={`py-1 text-[10px] font-semibold rounded border text-center transition-all cursor-pointer
                          ${resume.themeConfig.fontFamily === f.key
                            ? "border-teal-700 bg-teal-50/55 text-teal-850 dark:bg-teal-950/20 dark:text-teal-400"
                            : "border-zinc-200 dark:border-zinc-800 text-zinc-650 dark:text-zinc-400 hover:bg-zinc-50 dark:hover:bg-zinc-850"}`}
                      >
                        {f.name.split(" ")[0]}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Font Size & Spacing */}
                <div className="grid grid-cols-2 gap-3 pt-2 border-t border-zinc-100 dark:border-zinc-800">
                  <div className="space-y-1.5">
                    <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider block">Font Scale</span>
                    <select
                      value={resume.themeConfig.fontSize}
                      onChange={(e) => updateThemeConfig({ fontSize: e.target.value as any })}
                      className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded px-2 py-1 text-xs focus:outline-none text-zinc-700 dark:text-zinc-300"
                    >
                      {fontSizes.map((fs) => (
                        <option key={fs.key} value={fs.key}>{fs.name}</option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider block">Line Margins</span>
                    <select
                      value={resume.themeConfig.layoutSpacing}
                      onChange={(e) => updateThemeConfig({ layoutSpacing: e.target.value as any })}
                      className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded px-2 py-1 text-xs focus:outline-none text-zinc-700 dark:text-zinc-300"
                    >
                      {spacings.map((sp) => (
                        <option key={sp.key} value={sp.key}>{sp.name}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="h-4 w-px bg-zinc-200 dark:bg-zinc-800" />

          {/* Theme switch button */}
          <button
            onClick={toggleDarkMode}
            className="p-1.5 text-zinc-500 hover:text-zinc-850 dark:text-zinc-400 dark:hover:text-zinc-100 bg-zinc-100 dark:bg-zinc-800 rounded-lg hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors cursor-pointer border border-transparent"
            title="Toggle theme mode"
          >
            {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          {/* AI Review & Tailor Button */}
          <button
            onClick={() => setAiPanelOpen(true)}
            className="flex items-center gap-1.5 px-3.5 py-1.5 bg-teal-50 hover:bg-teal-100/80 dark:bg-zinc-900 dark:hover:bg-zinc-800 border border-teal-600/35 dark:border-teal-500/30 text-teal-700 dark:text-teal-400 font-extrabold text-xs rounded-lg transition-all cursor-pointer shadow-sm hover:shadow-md hover:scale-[1.02] no-print"
            title="Analyze and optimize your resume with Gemini AI"
          >
            <Sparkles className="w-3.5 h-3.5 text-teal-650 dark:text-teal-400" />
            AI Review & Tailor
          </button>

          {/* Save Action */}
          <button
            onClick={handleSave}
            disabled={savingStatus === "saving"}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 font-extrabold text-xs rounded-lg transition-all cursor-pointer shadow-xs hover:scale-[1.02] border
              ${savingStatus === "unsaved"
                ? "bg-amber-600 hover:bg-amber-700 border-amber-600 text-white shadow-amber-600/10 animate-pulse"
                : savingStatus === "saving"
                  ? "bg-zinc-100 dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700 text-zinc-400 dark:text-zinc-500 cursor-not-allowed"
                  : savingStatus === "error"
                    ? "bg-red-650 hover:bg-red-750 border-red-650 text-white"
                    : "bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 border-zinc-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-200"
              }`}
            title="Save changes (Ctrl + S)"
          >
            {savingStatus === "saving" ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <Save className="w-3.5 h-3.5" />
            )}
            <span>
              {savingStatus === "saving" ? "Saving..." : savingStatus === "unsaved" ? "Save Progress" : "Saved"}
            </span>
            <span className="hidden lg:inline text-[9px] opacity-60 font-mono ml-0.5">Ctrl+S</span>
          </button>

          {/* Download/Print Action */}
          <button
            onClick={handlePrint}
            disabled={isExporting}
            className="flex items-center gap-1.5 px-3.5 py-1.5 bg-teal-700 hover:bg-teal-800 disabled:bg-teal-850/80 disabled:cursor-not-allowed text-white font-bold text-xs rounded-lg transition-all cursor-pointer shadow-md shadow-teal-700/10"
            title={isExporting ? "Generating PDF document on server..." : "Export to high-fidelity PDF format"}
          >
            {isExporting ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <Printer className="w-3.5 h-3.5" />
            )}
            <span>{isExporting ? "Generating..." : "Export PDF"}</span>
          </button>
        </div>
      </header>

      {/* Main Workspace Frame */}
      <div className="flex-1 flex overflow-hidden relative">

        {/* Navigation column (Vertical panel) with Drag & Drop Section Sorting */}
        <aside className="w-16 md:w-56 bg-white dark:bg-zinc-900 border-r border-zinc-200 dark:border-zinc-850 flex flex-col justify-between py-4 select-none shrink-0 no-print">
          <div className="space-y-4">
            <div className="hidden md:block text-[9px] font-extrabold text-zinc-400 px-4 uppercase tracking-wider mb-2">Reorder & Select Sections</div>

            <DndContext
              sensors={sensors}
              collisionDetection={closestCenter}
              onDragEnd={handleDragEnd}
            >
              <SortableContext
                items={sortedNavigationItems.map(x => x.id)}
                strategy={verticalListSortingStrategy}
              >
                <nav className="space-y-1 px-2">
                  {sortedNavigationItems.map((item) => (
                    <SortableNavItem
                      key={item.id}
                      item={item}
                      activeSection={activeSection}
                      setActiveSection={setActiveSection}
                    />
                  ))}
                </nav>
              </SortableContext>
            </DndContext>

            <div className="h-px bg-zinc-100 dark:bg-zinc-800/80 mx-2 my-2" />

            <div className="px-2">
              <button
                onClick={() => setShowAddCustomModal(true)}
                className="w-full flex items-center justify-center gap-1.5 px-3 py-2 bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-700 dark:text-zinc-300 text-xs font-bold rounded-lg transition-colors cursor-pointer border border-transparent hover:border-zinc-200 dark:hover:border-zinc-700"
              >
                <Plus className="w-3.5 h-3.5 text-teal-700 dark:text-teal-400" />
                <span className="hidden md:inline">Add Custom Section</span>
              </button>
            </div>
          </div>

          <div className="mx-3 p-3 bg-zinc-50 dark:bg-zinc-950 border border-zinc-150 dark:border-zinc-850 rounded-xl text-[11px] text-zinc-500 dark:text-zinc-400 hidden md:block leading-relaxed space-y-1.5 shadow-2xs">
            <div className="flex items-center gap-1.5 font-bold text-zinc-700 dark:text-zinc-250">
              <Sparkles className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
              Recruiter Tip
            </div>
            <p>💡 Resumes with specific numbers (like <strong className="text-teal-700 dark:text-teal-400 font-semibold">"saved 15% in costs"</strong> or <strong className="text-teal-700 dark:text-teal-400 font-semibold">"led 12 projects"</strong>) perform much better than resumes with generic descriptions!</p>
          </div>
        </aside>

        {/* Content workspace column */}
        <main className="flex-1 flex overflow-hidden">
          {/* Active section Editor Panel */}
          <div className="w-full lg:w-[460px] xl:w-[500px] border-r border-zinc-200 dark:border-zinc-850 bg-white dark:bg-zinc-900 p-6 overflow-y-auto shrink-0 no-print flex flex-col justify-between">
            <div className="space-y-6">
              {renderActiveEditor()}
            </div>
          </div>

          {/* Interactive Live preview panel */}
          <div className="flex-1 overflow-hidden relative flex flex-col">
            {/* Live Indicator banner */}
            <div className="bg-zinc-100 dark:bg-zinc-950 border-b border-zinc-200/50 dark:border-zinc-900/50 px-6 py-2.5 flex items-center justify-between text-xs text-zinc-550 select-none shrink-0 no-print font-sans">
              <span className="flex items-center gap-2 font-bold text-[10px] uppercase tracking-wider text-teal-700 dark:text-teal-400">
                <span className="w-1.5 h-1.5 rounded-full bg-teal-600 animate-pulse" />
                Live Preview
              </span>
              <span className="hidden sm:inline text-[11px] text-zinc-500 dark:text-zinc-400 font-medium">✨ Click directly on any text in the preview to edit it instantly!</span>
            </div>

            <div className="flex-1 overflow-hidden">
              <PreviewContainer />
            </div>
          </div>
        </main>

        {/* Floating Conversational AI sidebar panel */}
        <PromptGuidance />

        {/* AI Analysis and Tailor Side Panel */}
        <AIAnalysisPanel isOpen={aiPanelOpen} onClose={() => setAiPanelOpen(false)} />
      </div>

      {/* Add Custom List Section Modal */}
      {showAddCustomModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs select-none">
          <div className="w-full max-w-sm bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl p-5 shadow-2xl animate-scale-up">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold text-sm text-zinc-900 dark:text-zinc-50">Create Custom Section</h3>
              <button
                onClick={() => setShowAddCustomModal(false)}
                className="p-1 text-zinc-400 hover:text-zinc-650 dark:hover:text-zinc-200 rounded-lg cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleAddCustomSection} className="space-y-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold uppercase tracking-wider text-zinc-405">List Title</label>
                <input
                  type="text"
                  value={newCustomSecTitle}
                  onChange={(e) => setNewCustomSecTitle(e.target.value)}
                  placeholder="e.g. Certifications, Key Projects, Awards"
                  className="w-full bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-850 rounded-lg px-3.5 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-teal-605 focus:border-teal-650 text-zinc-900 dark:text-zinc-150 transition-all"
                  autoFocus
                />
              </div>
              <div className="flex gap-2 justify-end pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddCustomModal(false)}
                  className="px-3.5 py-1.5 bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 text-xs font-bold rounded-lg cursor-pointer transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={!newCustomSecTitle.trim()}
                  className="px-3.5 py-1.5 bg-teal-700 hover:bg-teal-800 disabled:opacity-50 text-white text-xs font-bold rounded-lg cursor-pointer transition-colors shadow-md shadow-teal-700/10"
                >
                  Create
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
