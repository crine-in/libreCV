-- LibreCV Supabase Database Schema
-- Run this in the Supabase SQL Editor to set up your database tables, foreign keys, indexes, and row-level security policies.

-- Enable UUID generation extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. Profiles Table (extends Supabase auth.users)
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  full_name TEXT NOT NULL,
  avatar_url TEXT,
  bio TEXT,
  created_at TIMESTAMPTZ DEFAULT now() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT now() NOT NULL
);

-- Automatically create profiles when new users sign up via Supabase Auth
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name, avatar_url)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'full_name', NEW.email),
    NEW.raw_user_meta_data->>'avatar_url'
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger to execute the function on auth user creation
CREATE OR REPLACE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- 2. Templates Table
CREATE TABLE IF NOT EXISTS public.templates (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  description TEXT,
  thumbnail_url TEXT,
  author_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  is_official BOOLEAN DEFAULT false NOT NULL,
  schema JSONB NOT NULL, -- Core styles, dynamic layout presets, metadata
  stars_count INTEGER DEFAULT 0 NOT NULL,
  tags TEXT[] DEFAULT '{}'::TEXT[],
  created_at TIMESTAMPTZ DEFAULT now() NOT NULL
);

-- 3. Resumes Table
CREATE TABLE IF NOT EXISTS public.resumes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE, -- Nullable for anonymous sandbox exports
  title TEXT DEFAULT 'Untitled Resume' NOT NULL,
  template_slug TEXT REFERENCES public.templates(slug) ON DELETE SET DEFAULT DEFAULT 'minimal',
  theme_config JSONB NOT NULL DEFAULT '{"primaryColor": "#0f766e", "textColor": "#1f2937", "accentColor": "#f59e0b", "fontFamily": "sans", "fontSize": "medium", "layoutSpacing": "normal"}'::JSONB,
  content JSONB NOT NULL, -- Full schema-driven JSON resume content
  section_order TEXT[] NOT NULL DEFAULT '{"personal", "experience", "education", "projects", "skills", "languages", "customSections"}'::TEXT[],
  is_published BOOLEAN DEFAULT false NOT NULL,
  score_metrics JSONB, -- AI ATS, Readability, and completeness metrics
  created_at TIMESTAMPTZ DEFAULT now() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT now() NOT NULL
);

-- 4. Resume Versions Table (variant backups)
CREATE TABLE IF NOT EXISTS public.resume_versions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  resume_id UUID REFERENCES public.resumes(id) ON DELETE CASCADE NOT NULL,
  version_name TEXT NOT NULL,
  content JSONB NOT NULL,
  section_order TEXT[] NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now() NOT NULL
);

-- 5. Template Stars Table (for marketplace upvoting)
CREATE TABLE IF NOT EXISTS public.template_stars (
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  template_id UUID REFERENCES public.templates(id) ON DELETE CASCADE NOT NULL,
  PRIMARY KEY (user_id, template_id)
);

-- Trigger to increment stars_count on templates when starred
CREATE OR REPLACE FUNCTION public.handle_template_star()
RETURNS TRIGGER AS $$
BEGIN
  UPDATE public.templates
  SET stars_count = stars_count + 1
  WHERE id = NEW.template_id;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE OR REPLACE FUNCTION public.handle_template_unstar()
RETURNS TRIGGER AS $$
BEGIN
  UPDATE public.templates
  SET stars_count = GREATEST(0, stars_count - 1)
  WHERE id = OLD.template_id;
  RETURN OLD;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE OR REPLACE TRIGGER on_template_starred
  AFTER INSERT ON public.template_stars
  FOR EACH ROW EXECUTE FUNCTION public.handle_template_star();

CREATE OR REPLACE TRIGGER on_template_unstarred
  AFTER DELETE ON public.template_stars
  FOR EACH ROW EXECUTE FUNCTION public.handle_template_unstar();

-- Add relevant indexes for fast queries
CREATE INDEX IF NOT EXISTS resumes_user_id_idx ON public.resumes(user_id);
CREATE INDEX IF NOT EXISTS resume_versions_resume_id_idx ON public.resume_versions(resume_id);
CREATE INDEX IF NOT EXISTS templates_slug_idx ON public.templates(slug);
CREATE INDEX IF NOT EXISTS templates_stars_count_idx ON public.templates(stars_count DESC);

-- Enable Row Level Security (RLS) policies
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.templates ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.resumes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.resume_versions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.template_stars ENABLE ROW LEVEL SECURITY;

-- Profiles Policies
CREATE POLICY "Public profiles are readable by everyone" ON public.profiles
  FOR SELECT USING (true);

CREATE POLICY "Users can update their own profile" ON public.profiles
  FOR UPDATE USING (auth.uid() = id);

-- Templates Policies
CREATE POLICY "Templates are readable by everyone" ON public.templates
  FOR SELECT USING (true);

CREATE POLICY "Users can insert their own community templates" ON public.templates
  FOR INSERT WITH CHECK (auth.uid() = author_id);

CREATE POLICY "Authors can update/delete their templates" ON public.templates
  FOR ALL USING (auth.uid() = author_id);

-- Resumes Policies
CREATE POLICY "Users can view their own resumes" ON public.resumes
  FOR SELECT USING (auth.uid() = user_id OR user_id IS NULL);

CREATE POLICY "Users can insert their own resumes" ON public.resumes
  FOR INSERT WITH CHECK (auth.uid() = user_id OR user_id IS NULL);

CREATE POLICY "Users can edit their own resumes" ON public.resumes
  FOR UPDATE USING (auth.uid() = user_id OR user_id IS NULL);

CREATE POLICY "Users can delete their own resumes" ON public.resumes
  FOR DELETE USING (auth.uid() = user_id OR user_id IS NULL);

-- Resume Versions Policies
CREATE POLICY "Users can manage versions of their own resumes" ON public.resume_versions
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM public.resumes
      WHERE resumes.id = resume_versions.resume_id
      AND (resumes.user_id = auth.uid() OR resumes.user_id IS NULL)
    )
  );

-- Template Stars Policies
CREATE POLICY "Star records are visible to everyone" ON public.template_stars
  FOR SELECT USING (true);

CREATE POLICY "Users can toggle stars for templates" ON public.template_stars
  FOR ALL USING (auth.uid() = user_id);

-- Pre-populate official templates
INSERT INTO public.templates (slug, name, description, is_official, schema, tags)
VALUES
  ('minimal', 'Minimalist Standard', 'Clean, spacious design emphasizing clarity and elegance. Fits all professions, from fields to offices.', true, '{"primaryColor": "#0f766e", "fontFamily": "sans"}'::JSONB, ARRAY['clean', 'general', 'corporate']),
  ('developer', 'Developer Monospace', 'Highlight skills side-by-side with monospace formatting. Ideal for technical fields, developers, or scientists.', true, '{"primaryColor": "#1e293b", "fontFamily": "mono"}'::JSONB, ARRAY['tech', 'monospace', 'skills-focused']),
  ('corporate', 'Corporate Traditional', 'A traditional double-header grid with top contact columns and crisp divider lines. Perfect for business, finance, or administrative fields.', true, '{"primaryColor": "#1e3a8a", "fontFamily": "sans"}'::JSONB, ARRAY['traditional', 'executive', 'high-density']),
  ('creative', 'Creative Bold', 'Modern, double-column spacing with accent titles. Great for marketing, design, gastronomy, or other fields.', true, '{"primaryColor": "#db2777", "fontFamily": "sans"}'::JSONB, ARRAY['modern', 'creative', 'asymmetric']),
  ('startup', 'Sleek Startup', 'Compact, modern visual spacing with rounded pill tags. Great for tech startups, sales representatives, or modern agencies.', true, '{"primaryColor": "#4f46e5", "fontFamily": "sans"}'::JSONB, ARRAY['modern', 'pill-tags', 'compact'])
ON CONFLICT (slug) DO NOTHING;
