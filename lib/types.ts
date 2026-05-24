export interface PersonalInfo {
  fullName: string;
  title: string;
  email: string;
  phone: string;
  location: string;
  website: string;
  linkedin: string;
  github: string;
  summary: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  position: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description: string; // Plain text or markdown of key bullet points
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  fieldOfStudy: string;
  location: string;
  startDate: string;
  endDate: string;
  gpa: string;
}

export interface ProjectItem {
  id: string;
  name: string;
  description: string;
  url: string;
  technologies: string[];
}

export interface SkillCategory {
  id: string;
  category: string; // e.g., "Agricultural Management", "Programming Languages", "Interpersonal Skills"
  items: string[];   // e.g., ["Crop Rotation", "Machinery Ops"], ["TypeScript", "Next.js"], ["Team Leadership"]
}

export interface LanguageItem {
  name: string;
  proficiency: string; // e.g., "Native", "Fluent", "Conversational"
}

export interface CustomSectionItem {
  id: string;
  title: string;
  subtitle: string;
  date: string;
  description: string;
}

export interface CustomSection {
  id: string;
  title: string; // e.g. "Certifications", "Awards", "Volunteering", "Publications"
  items: CustomSectionItem[];
}

export interface ResumeContent {
  personal: PersonalInfo;
  experience: ExperienceItem[];
  education: EducationItem[];
  projects: ProjectItem[];
  skills: SkillCategory[];
  languages: LanguageItem[];
  customSections: CustomSection[];
}

export interface ThemeConfig {
  primaryColor: string;
  textColor: string;
  accentColor: string;
  fontFamily: string; // "sans", "serif", "mono", "system"
  fontSize: "small" | "medium" | "large";
  layoutSpacing: "compact" | "normal" | "loose";
}

export interface ScoreMetrics {
  atsScore: number;
  readabilityScore: number;
  impactScore: number;
  completenessScore: number;
  feedback: {
    section: string;
    type: "strength" | "warning" | "improvement";
    message: string;
    suggestedFix?: string;
  }[];
}

export interface Resume {
  id?: string;
  userId?: string;
  title: string;
  templateSlug: string; // "minimal" | "corporate" | "developer" | "creative" | "startup"
  themeConfig: ThemeConfig;
  content: ResumeContent;
  sectionOrder: string[]; // Ordered list of section keys
  scoreMetrics?: ScoreMetrics;
  isPublished: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface Template {
  id: string;
  slug: string;
  name: string;
  description: string;
  thumbnailUrl?: string;
  authorId?: string;
  isOfficial: boolean;
  starsCount: number;
  tags: string[];
  createdAt: string;
}

export interface AIGuidancePrompt {
  id: string;
  sectionId: string; // "experience", "skills", "summary"
  itemId?: string;    // specific experience/project ID if editing one
  message: string;    // Gemini questions asking for achievements/metrics
  suggestions: string[];
  loading: boolean;
}
