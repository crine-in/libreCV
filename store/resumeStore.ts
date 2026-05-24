import { create } from "zustand";
import { 
  Resume, 
  ResumeContent, 
  ThemeConfig, 
  ExperienceItem, 
  EducationItem, 
  ProjectItem, 
  SkillCategory, 
  LanguageItem, 
  CustomSection,
  CustomSectionItem,
  ScoreMetrics,
  AIGuidancePrompt
} from "@/lib/types";

// Default initial state representing a professional agronomist (multi-sector friendly example)
export const INITIAL_RESUME_CONTENT: ResumeContent = {
  personal: {
    fullName: "Alex Rivera",
    title: "Sustainable Agricultural Manager & Consultant",
    email: "alex.rivera@example.com",
    phone: "+1 (555) 019-2834",
    location: "Sacramento, CA",
    website: "https://alexrivera.ag",
    linkedin: "linkedin.com/in/alex-rivera-ag",
    github: "github.com/alexrivera-dev-ag",
    summary: "Dedicated agricultural operations manager with over 6 years of experience optimizing crop yields, managing large-scale teams, and implementing smart farming technology. Proven track record in reducing water usage by 20% while increasing crop productivity through data-driven agronomical practices."
  },
  experience: [
    {
      id: "exp-1",
      company: "Valley Green Farms",
      position: "Lead Farm Operations Manager",
      location: "Davis, CA",
      startDate: "2022-03",
      endDate: "Present",
      current: true,
      description: "Directing operations for a 1,200-acre organic farm yielding premium fruits and grains. Managed a seasonal team of 45+ workers.\nImplemented precision drip-irrigation scheduling and IoT soil sensors, decreasing water consumption by 22% while boosting seasonal tomato yields by 14%.\nNegotiated vendor contracts for organic fertilizers and seeds, securing a 12% cost reduction over two years."
    },
    {
      id: "exp-2",
      company: "Evergreen Agro Consulting",
      position: "Associate Crop Agronomist",
      location: "Modesto, CA",
      startDate: "2020-01",
      endDate: "2022-02",
      current: false,
      description: "Provided crop health assessments, pest management guidance, and soil fertility plans to 18 local farms.\nDiagnosed systemic crop blights early, implementing biological controls that saved client crops valued at over $350,000.\nDesigned and delivered community workshops on soil-regeneration techniques, drawing over 120 regional agriculturalists."
    }
  ],
  education: [
    {
      id: "edu-1",
      institution: "University of California, Davis",
      degree: "Bachelor of Science",
      fieldOfStudy: "Agricultural Science & Technology",
      location: "Davis, CA",
      startDate: "2015-09",
      endDate: "2019-06",
      gpa: "3.85"
    }
  ],
  projects: [
    {
      id: "proj-1",
      name: "AgriSensor: IoT Soil Monitoring Setup",
      description: "Built a localized soil moisture and temperature alert dashboard using low-power IoT microcontrollers, enabling real-time microclimate soil tracking.",
      url: "https://github.com/alexrivera-dev-ag/agrisensor",
      technologies: ["IoT Hardware", "MicroPython", "TailwindCSS", "Next.js"]
    }
  ],
  skills: [
    {
      id: "skill-1",
      category: "Agricultural Expertise",
      items: ["Precision Irrigation", "Crop Rotation Scheduling", "Organic Soil Husbandry", "Integrated Pest Management (IPM)", "Tractor & Heavy Machinery Operation"]
    },
    {
      id: "skill-2",
      category: "Management & Tech",
      items: ["Team Leadership (45+ staff)", "IoT Farm Automation Systems", "Agricultural Compliance & Safety", "Budgeting & Contract Negotiation"]
    }
  ],
  languages: [
    { name: "English", proficiency: "Native" },
    { name: "Spanish", proficiency: "Professional working" }
  ],
  customSections: [
    {
      id: "cust-1",
      title: "Certifications",
      items: [
        {
          id: "cust-item-1",
          title: "Certified Crop Adviser (CCA)",
          subtitle: "American Society of Agronomy",
          date: "2021",
          description: "License #503921. Focused on nutrient, soil, and water management."
        }
      ]
    }
  ]
};

export const DEFAULT_THEME: ThemeConfig = {
  primaryColor: "#0f766e", // Teal-700
  textColor: "#1f2937", // Gray-800
  accentColor: "#f59e0b", // Amber-500
  fontFamily: "sans",
  fontSize: "medium",
  layoutSpacing: "normal"
};

interface ResumeState {
  // Main Resume Data
  resume: Resume;
  
  // Undo/Redo System
  history: ResumeContent[];
  historyIndex: number;
  
  // UI States
  activeSection: string; // Active section being edited, e.g. "personal", "experience"
  activeItemId: string | null; // Detailed sub-item currently focused in editor
  isSaving: boolean;
  sandboxMode: boolean; // Sandbox playground without login
  
  // AI Guidance Prompt
  aiGuidance: AIGuidancePrompt | null;
  
  // Actions
  setResume: (resume: Resume) => void;
  updateTitle: (title: string) => void;
  updateThemeConfig: (config: Partial<ThemeConfig>) => void;
  updatePersonal: (personal: Partial<ResumeContent["personal"]>) => void;
  
  // Experience Actions
  addExperience: () => void;
  updateExperience: (id: string, updates: Partial<ExperienceItem>) => void;
  removeExperience: (id: string) => void;
  
  // Education Actions
  addEducation: () => void;
  updateEducation: (id: string, updates: Partial<EducationItem>) => void;
  removeEducation: (id: string) => void;
  
  // Project Actions
  addProject: () => void;
  updateProject: (id: string, updates: Partial<ProjectItem>) => void;
  removeProject: (id: string) => void;
  
  // Skills Actions
  addSkillCategory: () => void;
  updateSkillCategory: (id: string, category: string) => void;
  updateSkillItems: (id: string, items: string[]) => void;
  removeSkillCategory: (id: string) => void;
  
  // Language Actions
  addLanguage: () => void;
  updateLanguage: (index: number, updates: Partial<LanguageItem>) => void;
  removeLanguage: (index: number) => void;
  
  // Custom Section Actions
  addCustomSection: (title: string) => void;
  removeCustomSection: (sectionId: string) => void;
  addCustomItem: (sectionId: string) => void;
  updateCustomItem: (sectionId: string, itemId: string, updates: Partial<CustomSectionItem>) => void;
  removeCustomItem: (sectionId: string, itemId: string) => void;
  
  // Section ordering
  setSectionOrder: (order: string[]) => void;
  
  // UI & Active Panel states
  setActiveSection: (section: string) => void;
  setActiveItemId: (id: string | null) => void;
  setSandboxMode: (isSandbox: boolean) => void;
  setSaving: (saving: boolean) => void;
  
  // AI scores
  setScoreMetrics: (metrics: ScoreMetrics) => void;
  setAIGuidance: (guidance: AIGuidancePrompt | null) => void;
  
  // Undo/Redo triggers
  undo: () => void;
  redo: () => void;
  pushToHistory: (content: ResumeContent) => void;
}

export const useResumeStore = create<ResumeState>((set, get) => {
  // Helper to push a state snapshot into history for undo/redo
  const pushStateHistory = (newContent: ResumeContent) => {
    const { history, historyIndex } = get();
    const updatedHistory = history.slice(0, historyIndex + 1);
    set({
      history: [...updatedHistory, JSON.parse(JSON.stringify(newContent))],
      historyIndex: updatedHistory.length
    });
  };

  return {
    resume: {
      title: "My Professional Resume",
      templateSlug: "minimal",
      themeConfig: DEFAULT_THEME,
      content: INITIAL_RESUME_CONTENT,
      sectionOrder: ["personal", "experience", "education", "projects", "skills", "languages", "customSections"],
      isPublished: false
    },
    history: [JSON.parse(JSON.stringify(INITIAL_RESUME_CONTENT))],
    historyIndex: 0,
    activeSection: "personal",
    activeItemId: null,
    isSaving: false,
    sandboxMode: true,
    aiGuidance: null,

    setResume: (resume) => set({ 
      resume,
      history: [JSON.parse(JSON.stringify(resume.content))],
      historyIndex: 0
    }),
    
    updateTitle: (title) => set((state) => ({ 
      resume: { ...state.resume, title } 
    })),
    
    updateThemeConfig: (updates) => set((state) => ({ 
      resume: { 
        ...state.resume, 
        themeConfig: { ...state.resume.themeConfig, ...updates } 
      } 
    })),
    
    updatePersonal: (personalUpdates) => set((state) => {
      const updatedContent = {
        ...state.resume.content,
        personal: { ...state.resume.content.personal, ...personalUpdates }
      };
      pushStateHistory(updatedContent);
      return {
        resume: { ...state.resume, content: updatedContent }
      };
    }),

    addExperience: () => set((state) => {
      const newItem: ExperienceItem = {
        id: `exp-${Date.now()}`,
        company: "",
        position: "",
        location: "",
        startDate: "",
        endDate: "",
        current: false,
        description: ""
      };
      const updatedContent = {
        ...state.resume.content,
        experience: [...state.resume.content.experience, newItem]
      };
      pushStateHistory(updatedContent);
      return {
        resume: { ...state.resume, content: updatedContent },
        activeItemId: newItem.id
      };
    }),

    updateExperience: (id, updates) => set((state) => {
      const updatedContent = {
        ...state.resume.content,
        experience: state.resume.content.experience.map(item => 
          item.id === id ? { ...item, ...updates } : item
        )
      };
      // To avoid flood of history commits during character keypresses, 
      // we'll push history but this could be debounced or triggered on blur in UI.
      pushStateHistory(updatedContent);
      return {
        resume: { ...state.resume, content: updatedContent }
      };
    }),

    removeExperience: (id) => set((state) => {
      const updatedContent = {
        ...state.resume.content,
        experience: state.resume.content.experience.filter(item => item.id !== id)
      };
      pushStateHistory(updatedContent);
      return {
        resume: { ...state.resume, content: updatedContent },
        activeItemId: state.activeItemId === id ? null : state.activeItemId
      };
    }),

    addEducation: () => set((state) => {
      const newItem: EducationItem = {
        id: `edu-${Date.now()}`,
        institution: "",
        degree: "",
        fieldOfStudy: "",
        location: "",
        startDate: "",
        endDate: "",
        gpa: ""
      };
      const updatedContent = {
        ...state.resume.content,
        education: [...state.resume.content.education, newItem]
      };
      pushStateHistory(updatedContent);
      return {
        resume: { ...state.resume, content: updatedContent },
        activeItemId: newItem.id
      };
    }),

    updateEducation: (id, updates) => set((state) => {
      const updatedContent = {
        ...state.resume.content,
        education: state.resume.content.education.map(item => 
          item.id === id ? { ...item, ...updates } : item
        )
      };
      pushStateHistory(updatedContent);
      return {
        resume: { ...state.resume, content: updatedContent }
      };
    }),

    removeEducation: (id) => set((state) => {
      const updatedContent = {
        ...state.resume.content,
        education: state.resume.content.education.filter(item => item.id !== id)
      };
      pushStateHistory(updatedContent);
      return {
        resume: { ...state.resume, content: updatedContent },
        activeItemId: state.activeItemId === id ? null : state.activeItemId
      };
    }),

    addProject: () => set((state) => {
      const newItem: ProjectItem = {
        id: `proj-${Date.now()}`,
        name: "",
        description: "",
        url: "",
        technologies: []
      };
      const updatedContent = {
        ...state.resume.content,
        projects: [...state.resume.content.projects, newItem]
      };
      pushStateHistory(updatedContent);
      return {
        resume: { ...state.resume, content: updatedContent },
        activeItemId: newItem.id
      };
    }),

    updateProject: (id, updates) => set((state) => {
      const updatedContent = {
        ...state.resume.content,
        projects: state.resume.content.projects.map(item => 
          item.id === id ? { ...item, ...updates } : item
        )
      };
      pushStateHistory(updatedContent);
      return {
        resume: { ...state.resume, content: updatedContent }
      };
    }),

    removeProject: (id) => set((state) => {
      const updatedContent = {
        ...state.resume.content,
        projects: state.resume.content.projects.filter(item => item.id !== id)
      };
      pushStateHistory(updatedContent);
      return {
        resume: { ...state.resume, content: updatedContent },
        activeItemId: state.activeItemId === id ? null : state.activeItemId
      };
    }),

    addSkillCategory: () => set((state) => {
      const newItem: SkillCategory = {
        id: `skill-${Date.now()}`,
        category: "",
        items: []
      };
      const updatedContent = {
        ...state.resume.content,
        skills: [...state.resume.content.skills, newItem]
      };
      pushStateHistory(updatedContent);
      return {
        resume: { ...state.resume, content: updatedContent },
        activeItemId: newItem.id
      };
    }),

    updateSkillCategory: (id, category) => set((state) => {
      const updatedContent = {
        ...state.resume.content,
        skills: state.resume.content.skills.map(item => 
          item.id === id ? { ...item, category } : item
        )
      };
      pushStateHistory(updatedContent);
      return {
        resume: { ...state.resume, content: updatedContent }
      };
    }),

    updateSkillItems: (id, items) => set((state) => {
      const updatedContent = {
        ...state.resume.content,
        skills: state.resume.content.skills.map(item => 
          item.id === id ? { ...item, items } : item
        )
      };
      pushStateHistory(updatedContent);
      return {
        resume: { ...state.resume, content: updatedContent }
      };
    }),

    removeSkillCategory: (id) => set((state) => {
      const updatedContent = {
        ...state.resume.content,
        skills: state.resume.content.skills.filter(item => item.id !== id)
      };
      pushStateHistory(updatedContent);
      return {
        resume: { ...state.resume, content: updatedContent },
        activeItemId: state.activeItemId === id ? null : state.activeItemId
      };
    }),

    addLanguage: () => set((state) => {
      const newItem: LanguageItem = { name: "", proficiency: "" };
      const updatedContent = {
        ...state.resume.content,
        languages: [...state.resume.content.languages, newItem]
      };
      pushStateHistory(updatedContent);
      return {
        resume: { ...state.resume, content: updatedContent }
      };
    }),

    updateLanguage: (index, updates) => set((state) => {
      const updatedContent = {
        ...state.resume.content,
        languages: state.resume.content.languages.map((item, i) => 
          i === index ? { ...item, ...updates } : item
        )
      };
      pushStateHistory(updatedContent);
      return {
        resume: { ...state.resume, content: updatedContent }
      };
    }),

    removeLanguage: (index) => set((state) => {
      const updatedContent = {
        ...state.resume.content,
        languages: state.resume.content.languages.filter((_, i) => i !== index)
      };
      pushStateHistory(updatedContent);
      return {
        resume: { ...state.resume, content: updatedContent }
      };
    }),

    addCustomSection: (title) => set((state) => {
      const newSection: CustomSection = {
        id: `cust-${Date.now()}`,
        title,
        items: []
      };
      const updatedContent = {
        ...state.resume.content,
        customSections: [...(state.resume.content.customSections || []), newSection]
      };
      pushStateHistory(updatedContent);
      return {
        resume: { ...state.resume, content: updatedContent }
      };
    }),

    removeCustomSection: (sectionId) => set((state) => {
      const updatedContent = {
        ...state.resume.content,
        customSections: (state.resume.content.customSections || []).filter(sec => sec.id !== sectionId)
      };
      pushStateHistory(updatedContent);
      return {
        resume: { ...state.resume, content: updatedContent }
      };
    }),

    addCustomItem: (sectionId) => set((state) => {
      const newItem: CustomSectionItem = {
        id: `cust-item-${Date.now()}`,
        title: "",
        subtitle: "",
        date: "",
        description: ""
      };
      const updatedContent = {
        ...state.resume.content,
        customSections: (state.resume.content.customSections || []).map(sec => 
          sec.id === sectionId ? { ...sec, items: [...sec.items, newItem] } : sec
        )
      };
      pushStateHistory(updatedContent);
      return {
        resume: { ...state.resume, content: updatedContent },
        activeItemId: newItem.id
      };
    }),

    updateCustomItem: (sectionId, itemId, updates) => set((state) => {
      const updatedContent = {
        ...state.resume.content,
        customSections: (state.resume.content.customSections || []).map(sec => 
          sec.id === sectionId 
            ? { 
                ...sec, 
                items: sec.items.map(item => item.id === itemId ? { ...item, ...updates } : item) 
              } 
            : sec
        )
      };
      pushStateHistory(updatedContent);
      return {
        resume: { ...state.resume, content: updatedContent }
      };
    }),

    removeCustomItem: (sectionId, itemId) => set((state) => {
      const updatedContent = {
        ...state.resume.content,
        customSections: (state.resume.content.customSections || []).map(sec => 
          sec.id === sectionId 
            ? { ...sec, items: sec.items.filter(item => item.id !== itemId) } 
            : sec
        )
      };
      pushStateHistory(updatedContent);
      return {
        resume: { ...state.resume, content: updatedContent },
        activeItemId: state.activeItemId === itemId ? null : state.activeItemId
      };
    }),

    setSectionOrder: (order) => set((state) => ({
      resume: { ...state.resume, sectionOrder: order }
    })),

    setActiveSection: (section) => set({ activeSection: section, activeItemId: null }),
    setActiveItemId: (id) => set({ activeItemId: id }),
    setSandboxMode: (isSandbox) => set({ sandboxMode: isSandbox }),
    setSaving: (saving) => set({ isSaving: saving }),
    
    setScoreMetrics: (metrics) => set((state) => ({
      resume: { ...state.resume, scoreMetrics: metrics }
    })),
    
    setAIGuidance: (guidance) => set({ aiGuidance: guidance }),

    undo: () => set((state) => {
      const { history, historyIndex } = state;
      if (historyIndex > 0) {
        const nextIndex = historyIndex - 1;
        const prevContent = history[nextIndex];
        return {
          historyIndex: nextIndex,
          resume: { ...state.resume, content: JSON.parse(JSON.stringify(prevContent)) }
        };
      }
      return {};
    }),

    redo: () => set((state) => {
      const { history, historyIndex } = state;
      if (historyIndex < history.length - 1) {
        const nextIndex = historyIndex + 1;
        const nextContent = history[nextIndex];
        return {
          historyIndex: nextIndex,
          resume: { ...state.resume, content: JSON.parse(JSON.stringify(nextContent)) }
        };
      }
      return {};
    }),

    pushToHistory: (content) => pushStateHistory(content)
  };
});
