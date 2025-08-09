# FocusLens AI (Starter)

This is the full MVP for your "upload photo/video + quick narrative" analyzer that summarizes, verifies, recommends, and learns.
- `web/` – Next.js landing page, dashboard, and `/api/analyze`
- `mobile/` – Expo app that stores learning locally

## Quick Start
1) Set up `web/` first (add `OPENAI_API_KEY` to `.env.local`). Run `npm install && npm run dev`.
2) In `mobile/App.js` set `API_BASE` to your web API base URL.
3) Use the web dashboard to test analysis with a public asset URL.
4) Later, wire uploads to Supabase Storage and persist user models in Supabase.
