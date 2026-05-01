# NakshaAI

Production-ready Next.js 14 platform for generating South Asian house floor plans and 3D exterior visualizations.

## Tech Stack

- Next.js App Router + TypeScript
- Tailwind CSS with glassmorphism design tokens
- Auth.js (NextAuth v5 beta) for Google + Magic Link
- Supabase (PostgreSQL + Storage)
- Pollinations primary AI image generation with Hugging Face fallback
- TanStack Query + Zustand-ready hooks architecture

## Setup

1. Install dependencies:
   - `npm install`
2. Copy env:
   - `cp .env.example .env.local`
3. Add keys in `.env.local`.
4. Apply SQL in `supabase/schema.sql`.
5. Run:
   - `npm run dev`

## Implemented Routes

- `/` Landing page
- `/generate` Multi-step wizard
- `/dashboard` Personal designs overview
- `/explore` Public gallery scaffold
- `/design/[slug]` Public share page
- `/auth/signin` Sign in UI
- `/api/generate` Prompt construction + generation
- `/api/designs/save` Save design metadata
- `/api/designs/[slug]` Fetch public design and increment views
- `/api/og` Dynamic OG generation

## Notes

- Pollinations requires no API key.
- Free tier watermark/monetization hooks can be applied in `lib/pdf-generator.ts`.
- For conceptual visualization only. Consult a licensed architect before construction.
