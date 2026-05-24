# 🌿 LibreCV — Open Source AI-Powered Resume Builder

> Build premium, sector-agnostic, and ATS-optimized professional resumes using Next.js, Tailwind CSS, Supabase, and Gemini AI.

---

<p align="center">
  <img src="/logo-full.png" alt="LibreCV Banner" width="600" style="border-radius: 12px; box-shadow: 0 4px 30px rgba(0, 0, 0, 0.1);" />
</p>

LibreCV is a modern, open-source web application designed to empower individuals from **every work sector** — from software engineers to sustainable crop farmers, logistics coordinators, and creative designers — to create elegant, impact-driven, and highly professional CVs. By pairing intuitive, real-time builders with Gemini-powered AI, LibreCV simplifies ATS optimization, accomplishment tailoring, and structural polishing into a unified workspace.

---

## ✨ Core Highlights & Features

### 1. 📂 Block-Based Modular Editor
*   **Intuitive Drag-and-Drop**: Easily reorganize sections (Personal Info, Experience, Education, Projects, Skills, Custom Sections).
*   **Sector-Agnostic Custom Blocks**: Adapt section titles and content schemas dynamically. Create "Clinical Rotations" for nursing, "Equipment & Operations" for farming, or "Academic Publications" for research.
*   **Live Preview Canvas**: See exact A4/Letter rendering updates in real-time as you type, complete with responsive scaling.

### 2. 🤖 Gemini AI Enhancements
*   **Resume Raw Importer**: Paste messy text logs, LinkedIn exports, or plain markdown. Our Gemini router parses, structures, and dynamically hydrates the builder state.
*   **ATS Audit & Weakness Detection**: Automatically scores your resume across four quadrants: ATS compatibility, readability, impact metrics, and completeness. Detects weak verbs and recommends quantitative improvements (e.g., transforming *"Managed dairy herd"* into *"Administered precision health regimens and IoT feeding cycles for 120+ dairy cattle, boosting milk production yield by 14%"*).
*   **Job Description Tailor**: Match your active resume against a target job description. Instantly extract key terms, perform comparative audits, and tailor specific bullet points.

### 3. 🎨 Premium Curated Designs & Dynamic Layouts
*   **Designed to WOW**: Supports modern layouts crafted with custom color variables, professional typography combinations, and perfect visual hierarchies.
*   **Dynamic Theme Switcher**:
    *   `Minimal`: Understated serif elegance ideal for academia, legal, and traditional operations.
    *   `Developer`: Monospace highlights, side-by-side skills grids, and compact contact blocks designed for engineers.
    *   `Corporate`: Stately grid lines and top-accent highlights for business, finance, and logistics.
    *   `Creative`: Modern asymmetric spacing and sophisticated color accents for designers, writers, and culinary arts.
    *   `Startup`: High-impact stats highlight boxes and tag-style skills sections built for high-growth tech hires.

### 4. 🖨️ Zero-Truncation Print Engine
*   **Precision A4 Boundaries**: Integrated CSS pagination rules with exact margins (`1.8cm` vertical, `1.5cm` horizontal) mapped to standard paper sizes.
*   **Page-Break Protection**: Automated item containment rules prevent mid-line splits, cutting off bullet points, or orphaned subheadings when printing or saving as PDF (`window.print()`).

---

## 🛠️ Architecture & Data Flow

The following diagram illustrates the parsing, structuring, and persistence lifecycle when importing and editing a resume in LibreCV:

```mermaid
graph TD
    A[Dashboard Importer Modal] -->|Paste raw text| B[Gemini Parser Route /api/ai/parse-resume]
    B -->|Output structured JSON| C[Dashboard Steps Preview]
    C -->|Choose Template + Launch| D[Client v4 UUID Generation]
    D -->|Insert into DB| E{Supabase / local DB}
    E -->|Success| F[Hydrate Zustand Store]
    E -->|Fallback| G[LocalStorage Backup Cache]
    F -->|Redirect| H[/builder Real-Time Workspace]
    H -->|AutoSave debounced| I[Sync to Database]
```

---

## 🚀 Tech Stack

- **Framework**: Next.js 16 (App Router with Turbopack)
- **Styling**: Tailwind CSS v4 (incorporating CSS nesting and modular styling tokens)
- **Database & Auth**: Supabase Postgres & GoTrue authentication client
- **State Management**: Zustand (with undo/redo state history tracking)
- **AI Platform**: Google Gemini API via `@google/generative-ai`
- **Component Palette**: Lucide React icons, smooth backdrop blurs, and premium color palettes.

---

## 📦 Setting Up Locally

Follow these steps to run your own development instance of LibreCV:

### Prerequisities
Make sure you have Node.js (v18+) and your preferred package manager (pnpm, npm, yarn) installed.

### 1. Clone the repository & install dependencies
```bash
git clone https://github.com/your-username/librecv.git
cd librecv
pnpm install
```

### 2. Configure environment variables
Create a `.env.local` file in the root directory. You can copy the template from `.env.example`:
```bash
cp .env.example .env.local
```

Populate the following keys in your `.env.local`:
```env
NEXT_PUBLIC_SUPABASE_URL=https://your-supabase-project.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your-supabase-anon-key
GEMINI_API_KEY=your-google-gemini-api-key
```

### 3. Database Schema Migration
To initialize your Supabase Postgres database, navigate to your Supabase SQL Editor and run the queries defined inside [schema.sql](file:///home/johan/WebDev/next-js/librecv/supabase/migrations/schema.sql). This will set up:
- The `profiles` table (automatically synced via trigger upon user registration)
- The `templates` catalog
- The `resumes` table with standard RFC 4122 `UUID` identifiers
- Row-Level Security (RLS) policies allowing secure reading/writing of resumes

### 4. Boot the development server
```bash
pnpm dev
```
Open [http://localhost:3000](http://localhost:3000) on your local browser to begin crafting.

---

## 🤝 Contributing

We welcome contributions from developers, designers, copywriters, and professionals of all sectors! 

To get started, please read our [CONTRIBUTING.md](file:///home/johan/WebDev/next-js/librecv/CONTRIBUTING.md) guide and review our [CODE_OF_CONDUCT.md](file:///home/johan/WebDev/next-js/librecv/CODE_OF_CONDUCT.md).

## 📄 License

LibreCV is open-source software licensed under the MIT License. See `LICENSE` for details.
