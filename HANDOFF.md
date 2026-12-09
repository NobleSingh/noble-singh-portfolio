# Project Closeout & Handoff Document — Noble Singh Portfolio

**Owner:** Noble Singh (`noblesingh2003@gmail.com`)  
**Role:** Software Engineer  
**Location:** Amritsar, Punjab, India  
**Date:** December 9, 2026  

---

## 1. Project Overview

This repository is a personalized Next.js 16 (App Router + Turbopack) portfolio website built for **Noble Singh — Software Engineer**, styled in a unified warm-paper (`#f6f4f0`), deep-ink (`#171412`), and vermilion (`#ff4829`) editorial theme with `Inter` typography and English-only (`en`) routing.

---

## 2. Tech Stack & Dependencies

- **Framework:** Next.js `16.1.6` (Turbopack, App Router)
- **Language:** TypeScript `^5`
- **Styling:** Tailwind CSS `^4` (`@tailwindcss/postcss`, `tw-animate-css`, `shadcn/tailwind.css`)
- **UI & Motion:** `motion` (`motion/react`), `framer-motion`, `lucide-react`, `radix-ui`, `next-themes`, `lenis`
- **Component Structure:** shadcn/ui (`components.json`, `new-york` style, `@/components/ui`)

---

## 3. Folder & File Structure

```text
├── app/
│   ├── icon.svg                  # White-background NS monogram tab favicon
│   ├── globals.css               # Theme tokens (#f6f4f0, #171412, #ff4829) & Inter font rules
│   ├── layout.tsx                # Root redirect/shell
│   └── [lang]/
│       ├── layout.tsx            # Metadata, Inter font, light default theme, SmoothScroll
│       └── page.tsx              # Main page assembling all sections
├── components/
│   ├── ui/
│   │   ├── elias-author-hero.tsx # Ink-splash editorial hero, 3D book carousel & typewriter notes
│   │   ├── arc-gallery.tsx       # Finite scroll-driven WebGL2 project carousel
│   │   ├── paper-plane.tsx       # 3D WebGL2 folding letter contact form
│   │   ├── kiln-wordmark-footer.tsx # Procedural SVG wordmark & interactive ceramic tile footer
│   │   └── ...                   # shadcn/ui primitives (dialog, dropdown-menu, hover-card, etc.)
│   ├── sections/
│   │   ├── hero.tsx              # Hero section wired to Elias with Noble Singh's data
│   │   ├── about.tsx             # [001] About section + HangingProfile card
│   │   ├── stack.tsx             # [002] Tech Stack section
│   │   ├── projects.tsx          # [003] Projects section wired to ArcGallery (loop=false, scrollDriven=true)
│   │   ├── roadmap.tsx           # [004] 2021–2026 Roadmap timeline
│   │   └── contact.tsx           # [005] Contact section (left info + right PaperPlane) & KilnWordmarkFooter
│   ├── widgets/
│   │   ├── hanging-profile.tsx   # Physics-driven 16:9 landscape card ready for video (`videoSrc` prop)
│   │   └── theme-switcher.tsx    # Light / Dark theme toggle
│   ├── modals/                   # AboutModal, ContactModal, ProjectModal
│   ├── effects/                  # BlurReveal, InteractiveParticles, ManifestoFlow
│   └── layout/                   # ScrollProgress
├── contents/
│   ├── en.json                   # Bio, manifesto, projects (titles, covers, GitHub links), roadmap
│   └── shared.json               # Contact details, social links (LinkedIn, Gmail), tech stack items
├── dictionaries/
│   └── en.json                   # UI labels and section headings
├── public/
│   ├── projects/                 # Custom generated 16:9 project covers
│   │   ├── clin-nutri-ai.jpg
│   │   ├── tesla-prophet.jpg
│   │   └── bhel-attendance.jpg
│   ├── hero-slider/              # Custom generated monochrome hero visuals
│   └── stack/                    # SVG/PNG tech stack icons
├── lib/                          # i18n, loaders, markdown renderer, utils
├── providers/                    # LanguageProvider, ThemeProvider, SmoothScroll
└── types/                        # TypeScript interfaces
```

---

## 4. Key Customizations & Features

1. **Hero (`components/sections/hero.tsx` + `components/ui/elias-author-hero.tsx`):**
   - Ink-splash intro animation, `NOBLE SINGH` display header, `Software Engineer / AI / ML / B.Tech. GNDU` intro, interactive 3D project book carousel, self-writing `Engineering Notes` pad, and LinkedIn/Gmail links.
2. **About (`components/sections/about.tsx` + `components/widgets/hanging-profile.tsx`):**
   - Includes a swinging 16:9 landscape card (`HangingProfile`). To embed a video, place the file in `public/` (e.g. `public/intro.mp4`) and pass `<HangingProfile videoSrc="/intro.mp4" />` in `components/sections/about.tsx`.
3. **Projects (`components/sections/projects.tsx` + `components/ui/arc-gallery.tsx`):**
   - Finite, scroll-driven WebGL2 gallery (`loop={false}`, `scrollDriven={true}`) that centers Project 1 on entry, scrubs through Project 2 to Project 3 centered on scroll down (and reverses on scroll up), and opens each project's GitHub URL on click.
4. **Contact & Footer (`components/sections/contact.tsx` + `paper-plane.tsx` + `kiln-wordmark-footer.tsx`):**
   - Two-column contact section with Email, Direct Line, and Location on the left, and the 3D folding `PaperPlane` letter form on the right (opens a pre-filled `mailto:` draft).
   - Framed `KilnWordmarkFooter` with `noble singh` interactive SVG wordmark, section links, LinkedIn/Gmail socials, and smooth back-to-top button.

---

## 5. How to Run & Build

```bash
# 1. Install dependencies
npm install

# 2. Run local development server (http://localhost:3000)
npm run dev

# 3. Type-check
npx tsc --noEmit

# 4. Production build
npm run build
npm run start
```

---

## 6. Pending Owner Updates

- **GitHub Repository Links (`contents/en.json`):**
  - All 7 featured projects (`ClinNutri-AI`, `SourceMind-RAG`, `VisionScribe-AI`, `ResumeIQ-NLP`, `NeuroStage-ML`, `CardioPulse-Predict`, `CampusCore-Java`) are linked to their `https://github.com/NobleSingh/*` repositories.
- **Intro Video (Optional):**
  - Pass `videoSrc="/your-video.mp4"` to `<HangingProfile />` in `components/sections/about.tsx`.
