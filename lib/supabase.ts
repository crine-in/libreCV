import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const supabasePublishableKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || "";

// Graceful fallback for local development if keys are not set
export const isSupabaseConfigured = supabaseUrl.length > 0 && supabasePublishableKey.length > 0;

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabasePublishableKey)
  : null;

// Standard RFC4122 v4 UUID generator for secure and type-compliant database identifiers
export function generateUUID(): string {
  if (typeof window !== "undefined" && window.crypto && window.crypto.randomUUID) {
    return window.crypto.randomUUID();
  }
  // Fallback for older environments
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function (c) {
    const r = (Math.random() * 16) | 0;
    const v = c === "x" ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

// Mock database helper to allow the playground sandbox mode to feel functional
// even without Supabase setup, by utilizing localStorage.
export const mockDb = {
  saveResume: async (resumeData: any) => {
    if (typeof window !== "undefined") {
      const resumes = JSON.parse(localStorage.getItem("librecv_local_resumes") || "[]");
      const existingIndex = resumes.findIndex((r: any) => r.id === resumeData.id);
      
      const newResume = {
        ...resumeData,
        id: resumeData.id || generateUUID(),
        updatedAt: new Date().toISOString()
      };

      if (existingIndex > -1) {
        resumes[existingIndex] = newResume;
      } else {
        newResume.createdAt = new Date().toISOString();
        resumes.push(newResume);
      }
      
      localStorage.setItem("librecv_local_resumes", JSON.stringify(resumes));
      return newResume;
    }
    return resumeData;
  },

  getResumes: async () => {
    if (typeof window !== "undefined") {
      return JSON.parse(localStorage.getItem("librecv_local_resumes") || "[]");
    }
    return [];
  },

  getResumeById: async (id: string) => {
    if (typeof window !== "undefined") {
      const resumes = JSON.parse(localStorage.getItem("librecv_local_resumes") || "[]");
      return resumes.find((r: any) => r.id === id) || null;
    }
    return null;
  },

  deleteResume: async (id: string) => {
    if (typeof window !== "undefined") {
      const resumes = JSON.parse(localStorage.getItem("librecv_local_resumes") || "[]");
      const filtered = resumes.filter((r: any) => r.id !== id);
      localStorage.setItem("librecv_local_resumes", JSON.stringify(filtered));
    }
  }
};
