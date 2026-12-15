# Jonathan R. Van Der Westhuizen — Portfolio

Production-ready React + TypeScript + Vite + Tailwind CSS portfolio repository with a Vercel-compatible Resend serverless contact endpoint (`/api/contact.ts`).

## 1. Prerequisites
- Node.js 18+ and npm 9+
- A [React Bits Pro](https://pro.reactbits.dev/docs/components/circuit-flash) registry token (to install `@reactbits-starter/circuit-flash-tw`)
- A [Resend](https://resend.com) API key for the live contact form

## 2. Install & Run Locally
```bash
npm install
npx shadcn@latest add @reactbits-starter/circuit-flash-tw
npm run dev
```

> **Note on Circuit Flash:** This repository ships with `src/components/hero/CircuitFlashFallback.tsx` as a clearly marked temporary fallback because `@reactbits-starter/circuit-flash-tw` requires React Bits Pro registry access. After running the `npx shadcn@latest add` command above, swap `CircuitFlashFallback` in `src/app/App.tsx` with the installed component.

## 3. Environment Variables (`.env`)
Copy `.env.example` to `.env` and set:
- `RESEND_API_KEY` — Your server-side Resend API key
- `CONTACT_TO_EMAIL` — Destination inbox (`vanderwesthuizenlimited@gmail.com`)
- `CONTACT_FROM_EMAIL` — Verified sender address in Resend

## 4. Build & Deploy
```bash
npm run build
```
Deploy directly to Vercel (`vercel.json` is pre-configured for SPA routing and `/api/contact`).

## 5. Missing User-Supplied Assets to Configure
Edit `src/data/portfolio.ts` to add:
1. `linkedinUrl` (when ready)
2. `resumePath` (after placing an approved PDF in `public/documents/`)
3. Verified `liveUrl` / `repoUrl` values for individual projects
