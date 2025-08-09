# AI Analyzer – Web (Next.js)

Clean landing page (Copyleaks vibe), dashboard, and API endpoints for image/video analysis.
Uses: Next.js, Supabase (auth/storage later), OpenAI (vision + text).

## Quick Start
1) Copy `.env.example` → `.env.local` and fill values (at least OPENAI_API_KEY).
2) `npm install`
3) `npm run dev`
4) Open http://localhost:3000 → Dashboard → paste a public image/video URL and write a short note.

## Deployment
- Push to GitHub, import in Vercel, add env vars, deploy.

## Notes
- Price-check is stubbed; wire SerpAPI or retail APIs later.
- User model is demo in-memory; persist in Supabase `profiles` for real users.
