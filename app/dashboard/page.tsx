"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useResumeStore, INITIAL_RESUME_CONTENT } from "@/store/resumeStore";
import { supabase, mockDb, isSupabaseConfigured, generateUUID } from "@/lib/supabase";
import {
  Sparkles,
  Plus,
  Trash2,
  Copy,
  Edit3,
  FileText,
  Layout,
  Star,
  Search,
  LogOut,
  User as UserIcon,
  Sprout,
  Cpu,
  HeartHandshake,
  Compass,
  ArrowRight,
  Loader2,
  Share2,
  X,
  Check,
  CheckCircle,
  Zap
} from "lucide-react";

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [resumes, setResumes] = useState<any[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<"resumes" | "templates">("resumes");
  const [importModalOpen, setImportModalOpen] = useState(false);
  const [rawText, setRawText] = useState("");
  const [importLoading, setImportLoading] = useState(false);
  const [parsedResume, setParsedResume] = useState<any>(null);
  const [selectedTemplate, setSelectedTemplate] = useState("minimal");
  const [importStep, setImportStep] = useState<"input" | "preview">("input");

  useEffect(() => {
    // 1. Identify User Session
    if (isSupabaseConfigured && supabase) {
      supabase.auth.getSession().then(({ data: { session } }) => {
        if (session) {
          setUser(session.user);
          loadUserResumes(session.user.id);
        } else {
          // Check demo credentials
          const demoUser = localStorage.getItem("librecv_demo_user");
          if (demoUser) {
            setUser(JSON.parse(demoUser));
            loadDemoResumes();
          } else {
            router.push("/auth");
          }
        }
      });
    } else {
      const demoUser = localStorage.getItem("librecv_demo_user");
      if (demoUser) {
        setUser(JSON.parse(demoUser));
      } else {
        setUser({ email: "guest@librecv.org", fullName: "Guest User" });
      }
      loadDemoResumes();
    }
  }, [router]);

  const loadUserResumes = async (userId: string) => {
    try {
      setLoading(true);
      if (supabase) {
        const { data, error } = await supabase
          .from("resumes")
          .select("*")
          .eq("user_id", userId)
          .order("updated_at", { ascending: false });

        if (error) throw error;
        setResumes(data || []);
      }
    } catch (err) {
      console.error("Error loading resumes from Supabase:", err);
      loadDemoResumes(); // Fallback to localStorage
    } finally {
      setLoading(false);
    }
  };

  const loadDemoResumes = async () => {
    setLoading(true);
    const localResumes = await mockDb.getResumes();
    setResumes(localResumes);
    setLoading(false);
  };

const PRISTINE_BLANK_CONTENT = {
  personal: {
    fullName: "",
    title: "",
    email: "",
    phone: "",
    location: "",
    website: "",
    linkedin: "",
    github: "",
    summary: ""
  },
  experience: [],
  education: [],
  projects: [],
  skills: [],
  languages: [],
  customSections: []
};

  const handleCreateNewResume = async (templateSlug = "minimal", initialPresetType?: string) => {
    // Create new blank or pre-built model based on industry sectors
    let defaultContent: any;
    let title = "New Multi-Sector Resume";

    if (initialPresetType === "agronomy") {
      title = "Alex Rivera - Sustainable Agronomist CV";
      defaultContent = JSON.parse(JSON.stringify(INITIAL_RESUME_CONTENT));
    } else if (initialPresetType === "healthcare") {
      title = "Jordan Taylor - Nurse Practitioner CV";
      defaultContent = {
        personal: {
          fullName: "Jordan Taylor, NP",
          title: "Lead Family Nurse Practitioner",
          email: "jordan.taylor@example.com",
          phone: "+1 (555) 302-8491",
          location: "Austin, TX",
          website: "https://jordantaylor.health",
          linkedin: "linkedin.com/in/jordan-taylor-np",
          github: "",
          summary: "Compassionate Family Nurse Practitioner with over 8 years of clinical experience delivering evidence-based care. Proven track record managing 30+ patient clinical rotations daily while maintaining excellent care metrics."
        },
        experience: [
          {
            id: `exp-hp-1`,
            company: "Austin Memorial Hospital",
            position: "Nurse Practitioner (Family Practice)",
            location: "Austin, TX",
            startDate: "2020-04",
            endDate: "Present",
            current: true,
            description: "Direct patient care and clinical evaluations for diverse patient rosters. Diagnosed acute ailments and prescribed treatments.\nOptimized clinic intake systems, reducing patient wait times by an average of 18 minutes while keeping patient satisfaction scores above 96%.\nSpearheaded a preventative diabetic education program that led to a 15% reduction in ER admissions among program candidates."
          }
        ],
        education: [
          {
            id: "edu-hp-1",
            institution: "University of Texas at Austin",
            degree: "Master of Science in Nursing (MSN)",
            fieldOfStudy: "Family Nurse Practitioner",
            location: "Austin, TX",
            startDate: "2016-09",
            endDate: "2018-05",
            gpa: "3.90"
          }
        ],
        projects: [],
        skills: [
          {
            id: "sk-hp-1",
            category: "Clinical Competencies",
            items: ["Primary Care & Diagnostics", "Patient Care Plans", "Emergency Triage", "Electronic Health Records (EHR)", "Pharmacology & Medication Safety"]
          }
        ],
        languages: [
          { name: "English", proficiency: "Native" }
        ],
        customSections: []
      };
    } else if (initialPresetType === "logistics") {
      title = "Taylor Mason - Logistics Director CV";
      defaultContent = {
        personal: {
          fullName: "Taylor Mason",
          title: "Logistics Operations & Supply Chain Director",
          email: "taylor.mason@example.com",
          phone: "+1 (555) 441-9823",
          location: "Chicago, IL",
          website: "https://taylormason.supply",
          linkedin: "linkedin.com/in/taylor-mason-supply",
          github: "",
          summary: "Results-driven logistics director with over 10 years of experience managing global distribution chains, fleet routing algorithms, and multi-hub warehouses. Skilled at pruning redundant procedures to accelerate shipping rates."
        },
        experience: [
          {
            id: "exp-log-1",
            company: "Apex Distribution Global",
            position: "Global Director of Logistics & Transit",
            location: "Chicago, IL",
            startDate: "2018-09",
            endDate: "Present",
            current: true,
            description: "Managed logistics routing and courier coordination across 14 global distribution facilities, handling 50k+ daily transits.\nRestructured fleet routing procedures, slashing shipping fuel expenditure by 18% ($240k saved annually) and maximizing on-time delivery rates to 99.4%.\nNegotiated third-party freight tariffs and transit agreements, yielding an ongoing 11% operational savings."
          }
        ],
        education: [
          {
            id: "edu-log-1",
            institution: "University of Illinois",
            degree: "Bachelor of Science",
            fieldOfStudy: "Supply Chain Management & Logistics",
            location: "Urbana-Champaign, IL",
            startDate: "2010-09",
            endDate: "2014-05",
            gpa: "3.72"
          }
        ],
        projects: [],
        skills: [
          {
            id: "sk-log-1",
            category: "Supply Chain & Ops",
            items: ["Transit Optimization", "Tariffs & Customs", "Fleet Capacity Analytics", "Warehouse Systems Management (WMS)", "Contract Negotiations"]
          }
        ],
        languages: [
          { name: "English", proficiency: "Native" }
        ],
        customSections: []
      };
    } else {
      defaultContent = JSON.parse(JSON.stringify(PRISTINE_BLANK_CONTENT));
    }

    const newResumeData: any = {
      id: generateUUID(),
      user_id: user?.id || null,
      title,
      template_slug: templateSlug,
      theme_config: {
        primaryColor: templateSlug === "developer" ? "#1e293b" : "#0f766e",
        textColor: "#1f2937",
        accentColor: "#f59e0b",
        fontFamily: templateSlug === "developer" ? "mono" : "sans",
        fontSize: "medium",
        layoutSpacing: "normal"
      },
      content: defaultContent,
      section_order: ["personal", "experience", "education", "projects", "skills", "languages", "customSections"],
      is_published: false
    };

    if (isSupabaseConfigured && supabase && user?.id) {
      try {
        const { data, error } = await supabase
          .from("resumes")
          .insert([newResumeData])
          .select()
          .single();

        if (error) throw error;
        // Load in store
        const storeResume = {
          id: data.id,
          userId: data.user_id,
          title: data.title,
          templateSlug: data.template_slug,
          themeConfig: data.theme_config,
          content: data.content,
          sectionOrder: data.section_order,
          isPublished: data.is_published
        };
        useResumeStore.getState().setResume(storeResume);
        router.push("/builder");
      } catch (err) {
        console.error("Supabase insert failed, saving to localStorage:", err);
        const saved = await mockDb.saveResume(newResumeData);
        useResumeStore.getState().setResume({
          id: saved.id,
          userId: undefined,
          title: saved.title,
          templateSlug: saved.template_slug,
          themeConfig: saved.theme_config,
          content: saved.content,
          sectionOrder: saved.section_order,
          isPublished: saved.is_published
        });
        router.push("/builder");
      }
    } else {
      const saved = await mockDb.saveResume(newResumeData);
      useResumeStore.getState().setResume({
        id: saved.id,
        userId: undefined,
        title: saved.title,
        templateSlug: saved.template_slug,
        themeConfig: saved.theme_config,
        content: saved.content,
        sectionOrder: saved.section_order,
        isPublished: saved.is_published
      });
      router.push("/builder");
    }
  };

  const handleDashboardParseResume = async () => {
    if (!rawText.trim()) return;

    setImportLoading(true);
    try {
      const response = await fetch("/api/ai/parse-resume", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: rawText })
      });

      if (!response.ok) throw new Error("Resume parse failed");

      const data = await response.json();
      setParsedResume(data.parsedResume);
      setImportStep("preview");
    } catch (err) {
      console.error(err);
      alert("Failed to parse resume text. Please check your network or try again.");
    } finally {
      setImportLoading(false);
    }
  };

  const handleLaunchImportedResume = async () => {
    if (!parsedResume) return;

    setImportLoading(true);
    let title = parsedResume.personal?.fullName
      ? `${parsedResume.personal.fullName}'s Imported Resume`
      : "Imported Resume";

    const newResumeData: any = {
      id: generateUUID(),
      user_id: user?.id || null,
      title,
      template_slug: selectedTemplate,
      theme_config: {
        primaryColor: selectedTemplate === "developer" ? "#1e293b" : "#0f766e",
        textColor: "#1f2937",
        accentColor: "#f59e0b",
        fontFamily: selectedTemplate === "developer" ? "mono" : "sans",
        fontSize: "medium",
        layoutSpacing: "normal"
      },
      content: parsedResume,
      section_order: ["personal", "experience", "education", "projects", "skills", "languages", "customSections"],
      is_published: false
    };

    if (isSupabaseConfigured && supabase && user?.id) {
      try {
        const { data, error } = await supabase
          .from("resumes")
          .insert([newResumeData])
          .select()
          .single();

        if (error) throw error;

        const storeResume = {
          id: data.id,
          userId: data.user_id,
          title: data.title,
          templateSlug: data.template_slug,
          themeConfig: data.theme_config,
          content: data.content,
          sectionOrder: data.section_order,
          isPublished: data.is_published
        };
        useResumeStore.getState().setResume(storeResume);
        setImportModalOpen(false);
        router.push("/builder");
      } catch (err) {
        console.error("Supabase insert failed, saving to localStorage:", err);
        const saved = await mockDb.saveResume(newResumeData);
        useResumeStore.getState().setResume({
          id: saved.id,
          userId: undefined,
          title: saved.title,
          templateSlug: saved.template_slug,
          themeConfig: saved.theme_config,
          content: saved.content,
          sectionOrder: saved.section_order,
          isPublished: saved.is_published
        });
        setImportModalOpen(false);
        router.push("/builder");
      }
    } else {
      const saved = await mockDb.saveResume(newResumeData);
      useResumeStore.getState().setResume({
        id: saved.id,
        userId: undefined,
        title: saved.title,
        templateSlug: saved.template_slug,
        themeConfig: saved.theme_config,
        content: saved.content,
        sectionOrder: saved.section_order,
        isPublished: saved.is_published
      });
      setImportModalOpen(false);
      router.push("/builder");
    }
    setImportLoading(false);
  };

  const handleEditResume = (res: any) => {
    useResumeStore.getState().setResume({
      id: res.id,
      userId: res.user_id,
      title: res.title,
      templateSlug: res.template_slug || res.templateSlug || "minimal",
      themeConfig: res.theme_config || res.themeConfig,
      content: res.content,
      sectionOrder: res.section_order || res.sectionOrder || ["personal", "experience", "education", "projects", "skills", "languages", "customSections"],
      isPublished: res.is_published || res.isPublished || false
    });
    router.push("/builder");
  };

  const handleDeleteResume = async (id: string) => {
    if (!confirm("Are you sure you want to permanently delete this resume?")) return;

    if (isSupabaseConfigured && supabase && user?.id) {
      try {
        const { error } = await supabase
          .from("resumes")
          .delete()
          .eq("id", id);
        if (error) throw error;
        loadUserResumes(user.id);
      } catch (err) {
        console.error("Supabase delete failed, using localStorage:", err);
        await mockDb.deleteResume(id);
        loadDemoResumes();
      }
    } else {
      await mockDb.deleteResume(id);
      loadDemoResumes();
    }
  };

  const handleLogout = async () => {
    if (isSupabaseConfigured && supabase) {
      await supabase.auth.signOut();
    }
    localStorage.removeItem("librecv_demo_user");
    router.push("/");
  };

  const filteredResumes = resumes.filter(res =>
    res.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const officialTemplates = [
    { slug: "minimal", name: "Minimal Standard", desc: "Clarity, balance, and high-readability for traditional, academic, and executive jobs.", category: "Corporate & Fields", icon: Sprout, color: "bg-teal-50 text-teal-700" },
    { slug: "developer", name: "Developer Special", desc: "Monospace font scale with optimized tag alignment. Perfect for programming, science, and tech.", category: "Engineering & IT", icon: Cpu, color: "bg-indigo-50 text-indigo-700" },
    { slug: "corporate", name: "Executive Traditional", desc: "Crisp divider layouts, double column alignment, high information density.", category: "Executive & Admin", icon: Compass, color: "bg-amber-50 text-amber-700" },
    { slug: "creative", name: "Creative Bold", desc: "Bold asymmetrical highlights and multi-column visual spacing.", category: "Design & Media", icon: HeartHandshake, color: "bg-pink-50 text-pink-700" }
  ];

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 font-sans transition-colors duration-300 relative flex flex-col justify-between">
      {/* Decorative ambient blobs */}
      <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] rounded-full bg-teal-500/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] rounded-full bg-indigo-500/5 blur-[120px] pointer-events-none" />

      {/* Premium Header */}
      <header className="sticky top-0 z-30 bg-white dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800 px-6 py-4 flex items-center justify-between shadow-xs select-none">
        <div className="flex items-center gap-1.5 font-bold text-lg text-zinc-900 dark:text-zinc-50">
          <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-teal-700 text-white font-extrabold text-sm shadow-md shadow-teal-700/20">L</span>
          <span>Libre<span className="text-teal-700 dark:text-teal-400">CV</span></span>
          <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-400">Dashboard</span>
        </div>

        {/* User bar */}
        <div className="flex items-center gap-4">
          <div className="hidden sm:flex flex-col text-right">
            <span className="text-xs font-bold text-zinc-800 dark:text-zinc-200">{user?.fullName || user?.email || "User"}</span>
            <span className="text-[10px] text-zinc-400 font-medium truncate max-w-xs">{user?.email || "Demo Account"}</span>
          </div>

          <div className="w-8 h-8 rounded-full bg-teal-700 text-white flex items-center justify-center font-bold text-sm shadow-md shadow-teal-700/20">
            <UserIcon className="w-4 h-4" />
          </div>

          <button
            onClick={handleLogout}
            className="p-1.5 text-zinc-400 hover:text-red-500 dark:hover:text-red-400 rounded-lg cursor-pointer transition-colors"
            title="Log Out"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Main dashboard grid */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-6 py-8 z-10 grid grid-cols-1 lg:grid-cols-4 gap-8">

        {/* Left Side: Create presets card */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-5 shadow-xs space-y-5">
            <div className="space-y-1">
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-teal-750 dark:text-teal-400">Rapid CV Launcher</h3>
              <p className="text-sm font-bold text-zinc-800 dark:text-zinc-200">Start from high-impact industry presets.</p>
            </div>

            <div className="space-y-2">
              <button
                onClick={() => handleCreateNewResume("minimal", "agronomy")}
                className="w-full flex items-center gap-3 p-3 rounded-xl border border-zinc-200/50 dark:border-zinc-800/80 hover:border-teal-700/50 hover:bg-zinc-50 dark:hover:bg-zinc-850/50 text-left transition-all cursor-pointer group"
              >
                <div className="p-2 rounded-lg bg-emerald-50 dark:bg-emerald-950/20 text-emerald-700 shrink-0">
                  <Sprout className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-zinc-800 dark:text-zinc-200 group-hover:text-teal-750 dark:group-hover:text-teal-400">Agronomist & Farming</h4>
                  <p className="text-[10px] text-zinc-450 mt-0.5">Crop management and IoT</p>
                </div>
              </button>

              <button
                onClick={() => handleCreateNewResume("minimal", "healthcare")}
                className="w-full flex items-center gap-3 p-3 rounded-xl border border-zinc-200/50 dark:border-zinc-800/80 hover:border-teal-700/50 hover:bg-zinc-50 dark:hover:bg-zinc-850/50 text-left transition-all cursor-pointer group"
              >
                <div className="p-2 rounded-lg bg-pink-50 dark:bg-pink-950/20 text-pink-700 shrink-0">
                  <HeartHandshake className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-zinc-800 dark:text-zinc-200 group-hover:text-teal-750 dark:group-hover:text-teal-400">Nurse & Caregiver</h4>
                  <p className="text-[10px] text-zinc-450 mt-0.5">Clinical metrics & health standards</p>
                </div>
              </button>

              <button
                onClick={() => handleCreateNewResume("corporate", "logistics")}
                className="w-full flex items-center gap-3 p-3 rounded-xl border border-zinc-200/50 dark:border-zinc-800/80 hover:border-teal-700/50 hover:bg-zinc-50 dark:hover:bg-zinc-850/50 text-left transition-all cursor-pointer group"
              >
                <div className="p-2 rounded-lg bg-indigo-50 dark:bg-indigo-950/20 text-indigo-700 shrink-0">
                  <Compass className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-zinc-800 dark:text-zinc-200 group-hover:text-teal-750 dark:group-hover:text-teal-400">Logistics & Supply</h4>
                  <p className="text-[10px] text-zinc-450 mt-0.5">Transit routing & budgets</p>
                </div>
              </button>
            </div>

            <div className="h-px bg-zinc-100 dark:bg-zinc-800" />

            <div className="space-y-2">
              <button
                onClick={() => handleCreateNewResume("minimal")}
                className="w-full py-2.5 bg-zinc-150 hover:bg-zinc-200 dark:bg-zinc-850 dark:hover:bg-zinc-800 text-zinc-900 dark:text-zinc-50 font-bold text-xs rounded-xl cursor-pointer transition-colors flex items-center justify-center gap-1.5 border border-zinc-200 dark:border-zinc-800"
              >
                <Plus className="w-4 h-4" />
                Create Blank Resume
              </button>

              <button
                onClick={() => {
                  setRawText("");
                  setParsedResume(null);
                  setImportStep("input");
                  setImportModalOpen(true);
                }}
                className="w-full py-2.5 bg-teal-700 hover:bg-teal-800 text-white font-bold text-xs rounded-xl shadow-md shadow-teal-700/10 cursor-pointer transition-colors flex items-center justify-center gap-1.5 relative overflow-hidden group"
              >
                <div className="absolute inset-0 w-full h-full bg-linear-to-r from-teal-500/20 to-indigo-500/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                <Sparkles className="w-4 h-4 text-amber-300 fill-amber-300 animate-pulse" />
                <span>Import Resume with AI</span>
              </button>
            </div>
          </div>

          <div className="bg-gradient-to-br from-teal-900 to-indigo-900 rounded-2xl p-5 text-white shadow-md relative overflow-hidden select-none">
            <div className="absolute right-[-10%] bottom-[-10%] opacity-20 pointer-events-none">
              <Sparkles className="w-32 h-32 text-white" />
            </div>
            <h4 className="text-xs font-extrabold tracking-widest text-teal-350 uppercase mb-1.5">Pro tip</h4>
            <p className="text-sm font-extrabold leading-tight mb-2">Quantify Accomplishments!</p>
            <p className="text-[11px] text-teal-200/90 leading-relaxed mb-4">
              Employers appreciate data. Instead of saying "Optimized processes," say "Optimized transit scheduling, reducing courier transit times by 18%."
            </p>
            <Link
              href="/builder"
              className="inline-flex items-center gap-1 text-[11px] font-bold text-teal-300 hover:text-white transition-colors"
            >
              Learn in editor <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
        </div>

        {/* Right Side: Resumes list or Template marketplace */}
        <div className="lg:col-span-3 space-y-6">

          {/* Tabs header & search */}
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-between border-b border-zinc-200 dark:border-zinc-800 pb-4 select-none">
            <div className="flex gap-2 p-0.5 bg-zinc-150 dark:bg-zinc-900 rounded-xl">
              <button
                onClick={() => setActiveTab("resumes")}
                className={`px-4 py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer
                  ${activeTab === "resumes"
                    ? "bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-50 shadow-xs"
                    : "text-zinc-500 hover:text-zinc-850 dark:text-zinc-400"}`}
              >
                My Resumes ({resumes.length})
              </button>
              <button
                onClick={() => setActiveTab("templates")}
                className={`px-4 py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer
                  ${activeTab === "templates"
                    ? "bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-50 shadow-xs"
                    : "text-zinc-500 hover:text-zinc-850 dark:text-zinc-400"}`}
              >
                Template Gallery
              </button>
            </div>

            {activeTab === "resumes" && (
              <div className="relative w-full sm:w-64">
                <Search className="absolute left-3 top-2.5 w-4 h-4 text-zinc-400" />
                <input
                  type="text"
                  placeholder="Search resumes..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-white dark:bg-zinc-900 border border-zinc-250/30 dark:border-zinc-800 rounded-xl pl-9 pr-4 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-teal-650 focus:border-teal-750 text-zinc-850 dark:text-zinc-150 transition-all"
                />
              </div>
            )}
          </div>

          {/* Active section view */}
          {activeTab === "resumes" ? (
            loading ? (
              <div className="h-60 w-full flex flex-col items-center justify-center gap-3 text-zinc-400 select-none">
                <Loader2 className="w-8 h-8 text-teal-700 animate-spin" />
                <span className="text-xs font-medium">Fetching saved files...</span>
              </div>
            ) : filteredResumes.length === 0 ? (
              <div className="h-80 w-full border border-dashed border-zinc-250 dark:border-zinc-800 rounded-2xl flex flex-col items-center justify-center text-center p-6 gap-3 select-none">
                <FileText className="w-12 h-12 text-zinc-350" />
                <div className="space-y-1">
                  <h4 className="text-sm font-bold text-zinc-800 dark:text-zinc-200">No resumes found</h4>
                  <p className="text-xs text-zinc-455 max-w-xs mx-auto">Create a new sandbox file or choose a dynamic preset on the left side to get started!</p>
                </div>
                <button
                  onClick={() => handleCreateNewResume("minimal")}
                  className="px-4 py-2 bg-teal-700 hover:bg-teal-800 text-white font-bold text-xs rounded-xl shadow-md cursor-pointer transition-colors"
                >
                  Create First Resume
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredResumes.map((res) => (
                  <div
                    key={res.id}
                    className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800/80 rounded-2xl p-5 shadow-xs flex flex-col justify-between gap-4 group hover:shadow-md transition-all border-l-4"
                    style={{ borderLeftColor: res.theme_config?.primaryColor || "#0f766e" }}
                  >
                    <div className="space-y-2">
                      <div className="flex justify-between items-start">
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-500 capitalize">
                          {res.template_slug || "minimal"}
                        </span>
                        <div className="flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button
                            onClick={() => handleEditResume(res)}
                            className="p-1 text-zinc-400 hover:text-teal-700 dark:hover:text-teal-400 rounded-lg cursor-pointer"
                            title="Edit"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleDeleteResume(res.id)}
                            className="p-1 text-zinc-400 hover:text-red-500 dark:hover:text-red-400 rounded-lg cursor-pointer"
                            title="Delete"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                      <h4 className="text-sm font-bold text-zinc-850 dark:text-zinc-150 line-clamp-1">{res.title}</h4>
                      <p className="text-[11px] text-zinc-400">Last updated: {new Date(res.updated_at || res.updatedAt || Date.now()).toLocaleDateString()}</p>
                    </div>

                    <div className="pt-2 border-t border-zinc-50 dark:border-zinc-850 flex items-center justify-between text-xs font-bold text-teal-700 dark:text-teal-400">
                      <button
                        onClick={() => handleEditResume(res)}
                        className="flex items-center gap-1 hover:underline cursor-pointer"
                      >
                        Open Editor <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )
          ) : (
            /* Marketplace template gallery */
            <div className="space-y-6 select-none animate-fade-in">
              <div className="bg-amber-50 dark:bg-amber-950/20 border border-amber-250/20 rounded-2xl p-4 flex gap-3 text-xs text-amber-800 dark:text-amber-400">
                <Sparkles className="w-5 h-5 text-amber-500 shrink-0 fill-amber-500" />
                <div>
                  <span className="font-bold">Community Marketplace:</span> Star or remix standard models contributed by recruitment specialists across various industries. Fully responsive.
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-2 gap-6">
                {officialTemplates.map((temp) => (
                  <div key={temp.slug} className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-5 shadow-xs space-y-4 flex flex-col justify-between">
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-[9px] font-bold uppercase tracking-wider text-zinc-400">{temp.category}</span>
                        <button className="flex items-center gap-1 text-[10px] text-amber-500 font-bold bg-amber-50 dark:bg-amber-950/20 px-2 py-0.5 rounded-lg border border-amber-200/20">
                          <Star className="w-3 h-3 fill-current" />
                          <span>Official</span>
                        </button>
                      </div>
                      <h4 className="text-sm font-bold text-zinc-850 dark:text-zinc-150">{temp.name}</h4>
                      <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">{temp.desc}</p>
                    </div>

                    <div className="pt-3 border-t border-zinc-100 dark:border-zinc-800/80 flex items-center justify-between">
                      <div className="flex items-center gap-1.5 text-[11px] text-zinc-400 font-medium">
                        <Layout className="w-3.5 h-3.5" />
                        A4 Print Ready
                      </div>
                      <button
                        onClick={() => handleCreateNewResume(temp.slug)}
                        className="px-3.5 py-1.5 bg-teal-700 hover:bg-teal-800 text-white font-bold text-xs rounded-xl shadow-xs transition-colors cursor-pointer"
                      >
                        Use Template
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

      </main>

      {/* Premium Footer bar */}
      <footer className="w-full border-t border-zinc-200 dark:border-zinc-800/80 bg-white dark:bg-zinc-900 py-6 text-center select-none z-10 mt-auto">
        <p className="text-[11px] text-zinc-450 dark:text-zinc-500 font-bold tracking-wide">
          © {new Date().getFullYear()} LibreCV. Sector-Agnostic CV Builder & AI Refiner. Fully Open Source.
        </p>
      </footer>

      {/* Import with AI Modal */}
      {
        importModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs select-none animate-fade-in">
            <div className="w-full max-w-xl bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-2xl shadow-2xl flex flex-col max-h-[85vh] overflow-hidden">
              {/* Header */}
              <div className="px-5 py-4 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between bg-teal-50/40 dark:bg-teal-950/10">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-xl bg-teal-700 text-white shadow-md flex items-center justify-center">
                    <Sparkles className="w-4 h-4 animate-pulse fill-current" />
                  </div>
                  <div>
                    <h3 className="text-sm font-extrabold text-zinc-900 dark:text-zinc-50 tracking-tight">AI Resume Importer</h3>
                    <p className="text-[10px] text-zinc-500 font-medium">Parse any copy-pasted CV text into structured blocks</p>
                  </div>
                </div>
                <button
                  onClick={() => setImportModalOpen(false)}
                  className="p-1.5 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 rounded-lg cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Scrollable Modal Content */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {importStep === "input" ? (
                  <div className="space-y-4">
                    <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
                      Paste raw, unstructured copy from your old CV file (Word, PDF, LinkedIn markdown). The Gemini parser will intelligently extract all fields, format description details, and structure them properly.
                    </p>

                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">Copy-Paste Resume Text</label>
                      <textarea
                        value={rawText}
                        onChange={(e) => setRawText(e.target.value)}
                        placeholder="John Doe&#10;john.doe@email.com&#10;&#10;EXPERIENCE...&#10;Operations Lead at Valley Green Farms..."
                        rows={10}
                        className="w-full bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl p-3.5 text-xs focus:outline-none focus:ring-1 focus:ring-teal-650 focus:border-teal-650 text-zinc-900 dark:text-zinc-100 transition-all font-mono resize-none leading-relaxed"
                      />
                    </div>

                    {/* Target Template Selection */}
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">Choose Target Styling Template</label>
                      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                        {[
                          { slug: "minimal", name: "Minimal" },
                          { slug: "developer", name: "Monospace" },
                          { slug: "corporate", name: "Corporate" },
                          { slug: "creative", name: "Creative" },
                          { slug: "startup", name: "Startup" }
                        ].map((t) => (
                          <button
                            key={t.slug}
                            type="button"
                            onClick={() => setSelectedTemplate(t.slug)}
                            className={`py-2 px-3 text-xs font-bold rounded-lg border text-center transition-all cursor-pointer truncate
                            ${selectedTemplate === t.slug
                                ? "bg-teal-700 hover:bg-teal-800 text-white border-teal-700 shadow-sm"
                                : "bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-800"}`}
                          >
                            {t.name}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  /* Preview Step */
                  <div className="space-y-5">
                    <div className="flex flex-col items-center justify-center py-4 bg-emerald-50/15 dark:bg-emerald-950/10 border border-dashed border-emerald-500/20 rounded-xl">
                      <CheckCircle className="w-12 h-12 text-emerald-600 mb-2" />
                      <h4 className="text-sm font-bold text-zinc-900 dark:text-zinc-50">Resume Successfully Parsed!</h4>
                      <p className="text-[10px] text-zinc-500 font-medium">Review the preview below before launching the editor.</p>
                    </div>

                    <div className="p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-900/30 space-y-3">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <span className="text-[9px] text-zinc-400 uppercase font-bold block">Candidate Name:</span>
                          <span className="text-xs font-bold text-zinc-800 dark:text-zinc-200">{parsedResume?.personal?.fullName || "Not found"}</span>
                        </div>
                        <div>
                          <span className="text-[9px] text-zinc-400 uppercase font-bold block">Target Title:</span>
                          <span className="text-xs font-bold text-zinc-800 dark:text-zinc-200 truncate block">{parsedResume?.personal?.title || "Not found"}</span>
                        </div>
                        <div>
                          <span className="text-[9px] text-zinc-400 uppercase font-bold block">Contact Email:</span>
                          <span className="text-xs font-bold text-zinc-800 dark:text-zinc-200">{parsedResume?.personal?.email || "Not found"}</span>
                        </div>
                        <div>
                          <span className="text-[9px] text-zinc-400 uppercase font-bold block">Location:</span>
                          <span className="text-xs font-bold text-zinc-800 dark:text-zinc-200">{parsedResume?.personal?.location || "Not found"}</span>
                        </div>
                      </div>

                      <div className="h-px bg-zinc-200 dark:bg-zinc-800 my-1" />

                      <div className="grid grid-cols-3 gap-2 text-center">
                        <div className="p-2 bg-white dark:bg-zinc-950 rounded-lg border border-zinc-200 dark:border-zinc-800">
                          <span className="text-xs font-extrabold text-teal-650">{parsedResume?.experience?.length || 0}</span>
                          <span className="text-[9px] text-zinc-450 font-medium block">Experiences</span>
                        </div>
                        <div className="p-2 bg-white dark:bg-zinc-950 rounded-lg border border-zinc-200 dark:border-zinc-800">
                          <span className="text-xs font-extrabold text-emerald-650">{parsedResume?.education?.length || 0}</span>
                          <span className="text-[9px] text-zinc-455 font-medium block">Education</span>
                        </div>
                        <div className="p-2 bg-white dark:bg-zinc-950 rounded-lg border border-zinc-200 dark:border-zinc-800">
                          <span className="text-xs font-extrabold text-amber-650">{parsedResume?.skills?.length || 0}</span>
                          <span className="text-[9px] text-zinc-455 font-medium block">Skill Groups</span>
                        </div>
                      </div>
                    </div>

                    <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
                      Ready to load this content into the editor? Click the button below to instantiate the document and launch the block-based editor.
                    </p>
                  </div>
                )}
              </div>

              {/* Footer Buttons */}
              <div className="px-6 py-4 border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950/50 flex justify-end gap-2 shrink-0">
                {importStep === "input" ? (
                  <>
                    <button
                      type="button"
                      onClick={() => setImportModalOpen(false)}
                      className="px-4 py-2 border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-900 rounded-xl text-zinc-700 dark:text-zinc-300 font-bold text-xs cursor-pointer transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      onClick={handleDashboardParseResume}
                      disabled={importLoading || !rawText.trim()}
                      className="px-4 py-2 bg-teal-700 hover:bg-teal-800 disabled:opacity-50 text-white font-bold text-xs rounded-xl shadow-md cursor-pointer flex items-center gap-1.5 transition-colors"
                    >
                      {importLoading ? (
                        <>
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                          Parsing CV...
                        </>
                      ) : (
                        <>
                          <Sparkles className="w-3.5 h-3.5 text-amber-300 fill-amber-300" />
                          Analyze & Import
                        </>
                      )}
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={() => setImportStep("input")}
                      className="px-4 py-2 border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-900 rounded-xl text-zinc-700 dark:text-zinc-300 font-bold text-xs cursor-pointer transition-colors"
                    >
                      Go Back
                    </button>
                    <button
                      type="button"
                      onClick={handleLaunchImportedResume}
                      disabled={importLoading}
                      className="px-5 py-2 bg-teal-700 hover:bg-teal-800 disabled:opacity-50 text-white font-extrabold text-xs rounded-xl shadow-md cursor-pointer flex items-center gap-1.5 transition-colors"
                    >
                      {importLoading ? (
                        <>
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                          Launching Builder...
                        </>
                      ) : (
                        <>
                          <Zap className="w-3.5 h-3.5 text-amber-300 fill-amber-300" />
                          Launch Builder
                        </>
                      )}
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        )
      }
    </div >
  );
}
