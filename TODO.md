# Portfolio Automation & Launch To-Do List

## 1. Automated Email System (`PaperPlane` Contact Form)
Currently, submitting the `PaperPlane` form in [contact.tsx](components/sections/contact.tsx) opens a pre-filled `mailto:noblesingh2003@gmail.com` draft in the visitor's mail client. To send emails automatically from the website:

- [ ] **Choose an email provider** (recommended: **Resend** for Next.js, or **Formspree** for zero-backend):
  - **Option A — Resend:**
    - [ ] Create an account at https://resend.com and generate an API key.
    - [ ] Add `RESEND_API_KEY=re_...` to `.env.local` (ensure `.env.local` is in `.gitignore`).
    - [ ] Install `resend` (`npm install resend`).
    - [ ] Create `app/api/contact/route.ts` with input validation, rate limiting, and `resend.emails.send(...)` to `noblesingh2003@gmail.com`.
    - [ ] Update `PaperPlane` `onSubmit` in `components/sections/contact.tsx` to `fetch('/api/contact', { method: 'POST', ... })`.
  - **Option B — Formspree:**
    - [ ] Create a form at https://formspree.io linked to `noblesingh2003@gmail.com`.
    - [ ] Update `PaperPlane` `onSubmit` to `POST` JSON to your Formspree endpoint.

## 2. GitHub Repository & Project Links
- [ ] Install `git` locally (via `winget install --id Git.Git -e` or `Git.MinGit`) — `gh` CLI is already authenticated as `NobleSingh`.
- [ ] Create a new repository on `github.com/NobleSingh` for this portfolio and update `origin` away from `xkintaro/kintarowwwards`.
- [x] Updated all 7 project `"repo"` URLs in `contents/en.json` to your `github.com/NobleSingh/*` repositories (`ClinNutri-AI`, `SourceMind-RAG`, `VisionScribe-AI`, `ResumeIQ-NLP`, `NeuroStage-ML`, `CardioPulse-Predict`, `CampusCore-Java`).

## 3. Media & Profile Assets
- [ ] **Intro Video (optional):** Place your 16:9 intro/demo `.mp4` video in `public/` and pass `<HangingProfile videoSrc="/intro.mp4" />` in `components/sections/about.tsx`.
- [ ] **Social Links (optional):** Add any additional profiles (e.g., GitHub profile URL, X/Twitter) in `contents/shared.json`.

## 4. Production Verification & Deployment
- [ ] Run `npm run build` and `npx tsc --noEmit`.
- [ ] Deploy to Vercel (connect `NobleSingh` GitHub repo and add `RESEND_API_KEY` in Vercel Environment Variables if using Resend).
