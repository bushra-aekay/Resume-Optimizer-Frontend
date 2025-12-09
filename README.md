# ResumeOptimizer — Frontend

React + Vite frontend for submitting resume text and job descriptions, viewing AI-parsed results, and exporting LaTeX. Connects to the backend API to parse and tailor resumes.

## Quick summary
- Framework: React (Vite)
- UI: Tailwind + component primitives (Card, Button, Label)
- Purpose: send resume + job description to backend, display structured results and generated LaTeX, copy or download .tex

## Prerequisites
- Node.js 16+
- npm
- Running backend API (see backend/README). Frontend expects the backend base URL in an env variable.

## Setup (Windows)
1. Open terminal in this folder:
   npm install

2. Create/update .env file at resume-optimizer/.env:
   VITE_API_BASE_URL=http://localhost:5000/api

3. Run dev server:
   npm run dev
   Open the URL printed by Vite (usually http://localhost:5173)

## Available scripts
- npm run dev — start Vite dev server
- npm run build — build production assets (if configured)
- npm start — (if configured) serve built app

## Key files & components
- src/pages/Home.jsx — main app shell / API wiring
- src/pages/ResumeForm.jsx — form to submit resume and job description
- src/pages/ResumeOutput.jsx — displays parsed JSON and generated LaTeX; supports copy/download
- src/components/* — shared UI components (Card, Button, etc.)
- vite.config.js — Vite config
- .env — runtime API base (VITE_API_BASE_URL)

## Usage
1. Start backend API.
2. Start frontend (npm run dev).
3. Paste resume and job description in the form and submit.
4. Review parsed/tailored result and LaTeX output. Use "Copy Code" or "Download .tex File" in ResumeOutput.

## API contract (frontend expectations)
- POST { VITE_API_BASE_URL }/resume/analyze
  - Body: { resumeText, jdText }
  - Response: JSON with parsed and tailored resume (frontend uses result object; confirm backend shape)
- POST { VITE_API_BASE_URL }/resume/parse
  - Body: { resumeText }
  - Response: parsed resume JSON

## Troubleshooting
- CORS or network errors: confirm backend is running and VITE_API_BASE_URL matches backend origin.
- Unexpected AI response shape: check backend logs; the UI expects a structured JSON object (see backend/schema).
- Clipboard/copy failing: ensure browser permission to use navigator.clipboard in secure context (https or localhost).

## Development tips
- Modify src/pages/ResumeOutput.jsx to change LaTeX template or add download formats (PDF generation requires server-side tooling).
- Use the backend's schema (backend/utils/schema.js) to update frontend parsing/validation if AI schema changes.
- Add client-side validation for form inputs to improve UX.
