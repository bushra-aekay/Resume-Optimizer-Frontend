# ResumeOptimizer

Lightweight full-stack project to parse, optimize, and export tailored resumes (frontend React + backend Express + Google Gemini AI).

## Overview
- Frontend: [resume-optimizer](resume-optimizer) — React + Vite UI for submitting resume text and job descriptions.
- Backend: [backend](backend) — Express API that calls Google Gemini via [`parseText`](backend/services/aiService.js) and [`optimizeResume`](backend/services/aiService.js).

## Quick links
- Backend entry: [backend/index.js](backend/index.js)  
- Backend routes: [backend/routes/resumeRoutes.js](backend/routes/resumeRoutes.js) (exposes `/api/resume/analyze` and `/api/resume/parse`)  
- Controllers: [`tailorResume`](backend/controllers/resumeControllers.js), [`analyzeResume`](backend/controllers/resumeControllers.js) — [backend/controllers/resumeControllers.js](backend/controllers/resumeControllers.js)  
- AI service & schema: [`parseText`](backend/services/aiService.js), [`optimizeResume`](backend/services/aiService.js), [`RESUME_PARSER_SCHEMA`](backend/utils/schema.js) — [backend/services/aiService.js](backend/services/aiService.js), [backend/utils/schema.js](backend/utils/schema.js)  
- Utility helpers: [`cleanAIResponse`](backend/utils/aiUtils.js), [`compareTextSimilarity`](backend/utils/textUtils.js) — [backend/utils/aiUtils.js](backend/utils/aiUtils.js), [backend/utils/textUtils.js](backend/utils/textUtils.js)  
- Frontend pages: [`Home`](resume-optimizer/src/pages/Home.jsx), [`ResumeForm`](resume-optimizer/src/pages/ResumeForm.jsx), [`ResumeOutput`](resume-optimizer/src/pages/ResumeOutput.jsx) — [resume-optimizer/src/pages/Home.jsx](resume-optimizer/src/pages/Home.jsx), [resume-optimizer/src/pages/ResumeForm.jsx](resume-optimizer/src/pages/ResumeForm.jsx), [resume-optimizer/src/pages/ResumeOutput.jsx](resume-optimizer/src/pages/ResumeOutput.jsx)  
- Frontend config: [resume-optimizer/vite.config.js](resume-optimizer/vite.config.js), [resume-optimizer/.env](resume-optimizer/.env)

## Prerequisites
- Node.js (16+ recommended)
- npm
- Google Gemini API key (set as `GEMINI_API_KEY` in backend `.env`)

## Setup

1. Clone repo / open workspace.

2. Backend
   - cd backend
   - npm install
   - Create/update [backend/.env](backend/.env) with:
     - `GEMINI_API_KEY=your_gemini_api_key`
     - Optionally `PORT`
   - Run:
     - npm run dev (uses nodemon) or npm start

3. Frontend
   - cd resume-optimizer
   - npm install
   - Ensure API base in [resume-optimizer/.env](resume-optimizer/.env) points to backend (default `VITE_API_BASE_URL=http://localhost:5000/api`)
   - Run:
     - npm run dev
   - Open the dev URL printed by Vite (usually http://localhost:5173)

## Usage
- Open the frontend, paste your resume text and a job description in the form ([`ResumeForm`](resume-optimizer/src/pages/ResumeForm.jsx)).
- The form posts to the backend endpoint configured in [`Home`](resume-optimizer/src/pages/Home.jsx) via `API_ENDPOINT`.
- Backend pipeline:
  - Parse resume with [`parseText`](backend/services/aiService.js) (uses Gemini, schema: [`RESUME_PARSER_SCHEMA`](backend/utils/schema.js))
  - Optimize / tailor resume with [`optimizeResume`](backend/services/aiService.js)
  - Responses are returned to the frontend and displayed/exported in [`ResumeOutput`](resume-optimizer/src/pages/ResumeOutput.jsx)

## API
- POST /api/resume/analyze (mapped to [`tailorResume`](backend/controllers/resumeControllers.js) in [backend/routes/resumeRoutes.js](backend/routes/resumeRoutes.js))
  - Body: { resumeText, jdText } — returns structured original and tailored JSON.
- POST /api/resume/parse (mapped to [`analyzeResume`](backend/controllers/resumeControllers.js))  
  - Body: { resumeText } — returns parsed JSON.

## Environment variables
- Backend: [backend/.env](backend/.env) — must include `GEMINI_API_KEY`.  
- Frontend: [resume-optimizer/.env](resume-optimizer/.env) — set `VITE_API_BASE_URL` to backend API base.

## Notes & Troubleshooting
- If the AI returns non-JSON or the parse fails, check logs printed by the backend; errors are logged in the console in [`backend/services/aiService.js`](backend/services/aiService.js) and handled in [`backend/controllers/resumeControllers.js`](backend/controllers/resumeControllers.js).
- If frontend cannot reach backend, confirm `VITE_API_BASE_URL` and CORS (backend uses cors in [backend/index.js](backend/index.js)).
- The expected contract for AI responses is defined in [`RESUME_PARSER_SCHEMA`](backend/utils/schema.js). Mismatches will cause JSON parse errors.

## Development tips
- Use the helper [`cleanAIResponse`](backend/utils/aiUtils.js) to sanitize raw AI string responses if needed.
- To change the frontend UI, edit components under [resume-optimizer/src/components](resume-optimizer/src/components) and pages under [resume-optimizer/src/pages](resume-optimizer/src/pages).

