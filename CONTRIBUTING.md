# 🤝 Contributing to LibreCV

Thank you for your interest in contributing to LibreCV! We are excited to build a modern, AI-powered, open-source resume platform that serves professionals across **every possible industry and trade**. 

By contributing, you help make professional resume building accessible and powerful for software engineers, farmers, logistics operators, nurses, educators, designers, and many more.

This document outlines the guidelines, workflows, and standards for contributing to this repository.

---

## 🗺️ Code of Conduct

All contributors are expected to adhere to our [Code of Conduct](./CODE_OF_CONDUCT.md). Please read it to understand our community standards and expectations.

---

## 🛠️ Getting Started & Local Setup

1. **Fork the Repository**: Create a personal fork of the repository on GitHub.
2. **Clone Locally**:
   ```bash
   git clone https://github.com/crine-in/librecv.git
   cd librecv
   ```
3. **Install Dependencies**: We use `pnpm` as our primary package manager.
   ```bash
   pnpm install
   ```
4. **Environment Setup**: Copy `.env.example` to `.env.local` and add your development API keys for Supabase and Google Gemini.
5. **Run the Development Server**:
   ```bash
   pnpm dev
   ```

---

## 🚀 Development Guidelines

### 1. Multi-Industry & Sector-Agnostic Integrity
Because LibreCV is designed to support individuals from **all conceivable jobs**, avoid adding highly tech-specific defaults or constraints inside global schemas.
- Ensure all custom forms, input validations, and AI prompts are sector-agnostic.
- Verify that standard resume examples or AI metrics remain highly applicable to agriculturalists, retail workers, logistics leaders, nurses, and developers alike.

### 2. State & Store Flow (`store/resumeStore.ts`)
We use Zustand to manage active resume structures.
- Always check that store updates do not trigger unnecessary canvas re-renders.
- Keep the state representation simple and serializable so that local backups (`localStorage`) and Supabase syncers work cleanly.

### 3. Schema Constraints (UUID Identifiers)
The PostgreSQL database expects strict v4 `UUID` identifiers for the top-level resume records.
- **Do not** allocate string template IDs like `res-${Date.now()}`.
- Always import and use the standard `generateUUID()` utility found inside `lib/supabase.ts` for any client-side ID allocations.

### 4. Print & A4 Layout Guidelines (`app/globals.css`)
Our export model uses high-fidelity browser print rendering (`window.print()`).
- All layouts must conform strictly to standard A4 margins.
- Ensure children elements use Tailwind print-prevent rules (`page-break-inside: avoid;` or `break-inside-avoid`) to prevent ugly vertical page cuts.

---

## 📥 Submitting a Pull Request (PR)

1. **Create a Topic Branch**: Use descriptive branch names, e.g., `feature/ai-tailor-optimizations` or `bugfix/uuid-persistence-fix`.
2. **Write Clean Code**: Ensure your files are formatted correctly and compile with zero TypeScript warnings.
3. **Update Documentation**: If your pull request introduces new templates, schemas, or API variables, update `README.md` and the appropriate registry schema in `lib/templates-registry.ts`.
4. **Submit for Review**: Push your branch to GitHub and open a Pull Request against the `main` branch of LibreCV.
5. **Detail the Changes**: Provide a clear summary of what was added or fixed, along with screenshots/gifs of UI updates.

---

## 📝 Commit Message Format

We recommend following the conventional commits standard:
- `feat`: A new feature (e.g., `feat: integrate gemini resume parser route`)
- `fix`: A bug fix (e.g., `fix: replace template IDs with compliant UUID format`)
- `docs`: Documentation changes only
- `style`: Changes that do not affect the meaning of the code (white-space, formatting, missing semi-colons, etc)
- `refactor`: A code change that neither fixes a bug nor adds a feature

---

Thank you for dedicating your time to improving LibreCV! 🌿
