# Portfolio Local Setup & Deployment Guide

This guide walks you through extracting the `jonathan-portfolio-repo.zip` project, installing all required dependencies (including the React Bits **Circuit Flash** component), configuring light/dark mode and your portrait, and running the site locally or deploying it to Vercel.

---

## 1. Prerequisites

You already have **Node.js** and **React** installed. Verify your Node/npm versions in a terminal:

```bash
node -v   # v18+ recommended
npm -v    # v9+ recommended
```

---

## 2. Extract & Install Dependencies

1. Unzip `jonathan-portfolio-repo.zip` into a folder on your computer, then open that folder in your terminal:

```bash
cd jonathan-portfolio-repo
```

2. Install all Node packages (`react`, `react-dom`, `lucide-react`, `zod`, `vite`, `tailwindcss`, `typescript`):

```bash
npm install
```

3. If you use **shadcn/ui** primitives or want to initialize shadcn before adding Circuit Flash, run:

```bash
npx shadcn@latest init
```

4. Install the official React Bits **Circuit Flash** component from the project root:

```bash
npx shadcn@latest add @reactbits-starter/circuit-flash-tw
```

> **Note:** `@reactbits-starter/circuit-flash-tw` is part of **React Bits Pro**. Make sure your `.npmrc` or shadcn registry auth is configured for `@reactbits-starter` before running the command above. Until you install it, the project uses `src/components/hero/CircuitFlashFallback.tsx` so the app builds and runs immediately without errors. Once installed, replace `CircuitFlashFallback` in `src/app/App.tsx` with the imported Circuit Flash component.

---

## 3. Add Your Portrait & Optional Assets

Your portrait image is already included inside `public/images/jonathan-portrait.jpg` in the zip archive.

To add optional links or your résumé PDF:
1. Open `src/data/portfolio.ts`.
2. Update `linkedinUrl` when you are ready to publish your LinkedIn profile.
3. Place an approved public résumé PDF (without private reference contact details or demo passwords) in `public/documents/` and set `resumePath: '/documents/your-resume.pdf'`.

---

## 4. Configure the Contact Form (Resend)

The contact endpoint lives at `api/contact.ts` and uses **Resend** (`https://resend.com`) so your API key stays strictly server-side.

1. Copy `.env.example` to `.env`:

```bash
cp .env.example .env
```

2. Fill in your values in `.env`:

```env
RESEND_API_KEY=re_your_actual_resend_api_key
CONTACT_TO_EMAIL=vanderwesthuizenlimited@gmail.com
CONTACT_FROM_EMAIL=Portfolio Contact <onboarding@resend.dev>
```

> Never prefix these variables with `VITE_`—keeping them unprefixed ensures Vite never bundles them into client-side JavaScript.

---

## 5. Run Locally

Start the Vite development server:

```bash
npm run dev
```

Open the local URL printed in your terminal (typically `http://localhost:5173`).

To test the production build locally:

```bash
npm run build
npm run preview
```

---

## 6. Deploy to Vercel (Recommended)

`vercel.json` is already configured for SPA routing and the `/api/contact` serverless function.

1. Push the folder to a GitHub repository (make sure `.env` is ignored—`.gitignore` already excludes it).
2. Import the repository in [Vercel](https://vercel.com).
3. Add `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, and `CONTACT_FROM_EMAIL` under **Project Settings → Environment Variables**.
4. Click **Deploy**.
