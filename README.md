# Muhammad Huzaifa — Personal Portfolio

A fast, cinematic, tab-based portfolio built with **Next.js 15 (App Router)**, **TypeScript**, **Tailwind CSS v4**, **Framer Motion (`LazyMotion` + async `domMax`)**, and **lucide-react**.

## Design System Tokens

Defined once in `src/app/globals.css`:

| Token | Value | Usage |
|---|---|---|
| `--bg` | `#09090B` | Primary page background |
| `--surface` | `#18181B` | Solid cards, pills, and portrait frame |
| `--border` | `rgba(255,255,255,0.08)` | 1px subtle border everywhere |
| `--border-hover` | `rgba(34,211,238,0.40)` | Hover border accent |
| `--text-primary` | `#F4F4F5` | Headings and primary copy |
| `--text-secondary` | `#A1A1AA` | Body and supporting copy |
| `--text-muted` | `#71717A` | Metadata and labels |
| `--accent` | `#22D3EE` | Active tab, primary accent, links, key metrics, focus rings |
| `--accent-secondary` | `#A855F7` | Second stop of name/primary button gradient and faint rim light |
| `--radius-card` | `12px` | Cards and images |
| `--radius-pill` | `999px` | Pills and buttons |
| `--ease-standard` | `cubic-bezier(0.22, 1, 0.36, 1)` | Single motion curve |

## Glass Design System

Three real `backdrop-filter` levels plus faux glass utilities defined once in `src/app/globals.css`:

| Class | Background | Border | Blur / Saturation | Used On |
|---|---|---|---|---|
| `.glass-1` | `rgba(255,255,255,0.04)` + dark backing | `rgba(255,255,255,0.08)` | `12px` | Footer bar (and glass-1 button/input tokens) |
| `.glass-2` | `rgba(255,255,255,0.06)` + dark backing | `rgba(255,255,255,0.10)` | `16px` / `saturate(140%)` | Floating navbar |
| `.glass-3` | `rgba(255,255,255,0.09)` + dark backing | `rgba(255,255,255,0.14)` | `20px` / `saturate(150%)` | Hero portrait frame, Volunteer highlight card, Contact form panel, Project modal & Lightbox bar |
| `.glass-faux` / `.glass-faux-chip` | Gradient translucency, **no blur** | `rgba(255,255,255,0.09–0.10)` | None | Repeated cards, badges, pills, timeline items, social chips |

- **Real vs. faux rule:** Maximum 4–5 concurrent `backdrop-filter` layers on desktop; mobile (`≤ 768px`) and low-core devices (`hardwareConcurrency ≤ 4`, via `.glass-reduced-blur`) keep real blur strictly on essential `[data-glass-essential="true"]` elements (navbar & modals/lightboxes).
- **Fallbacks & accessibility:** `@supports not (backdrop-filter: blur(1px))` falls back to solid `#18181B` (`92%`); `prefers-reduced-transparency: reduce` and `prefers-contrast: more` switch all glass surfaces to opaque `#18181B` with stronger borders.
- **Adjusting blur:** Edit `--glass-1-blur`, `--glass-2-blur`, `--glass-3-blur`, and `--glass-*-saturate` in `src/app/globals.css`.

## Vercel Projects Integration (Live API + Fallback)

The **Projects** tab fetches deployed projects on the **server** from `GET https://api.vercel.com/v9/projects` with Next.js ISR (`revalidate: 3600`), keeping your token strictly server-side:

1. Create a token in Vercel Dashboard: **Account Settings → Tokens**.
2. Add it to `.env.local` (never committed to git):
   ```env
   VERCEL_TOKEN=your_vercel_token_here
   # Optional: Team ID (Team Settings -> General)
   VERCEL_TEAM_ID=
   ```
3. Restart the server (`npm run dev` or `npm run build && npm run start`).
4. For production on Vercel, add `VERCEL_TOKEN` (and optional `VERCEL_TEAM_ID`) under **Settings → Environment Variables**.
5. **Curate projects** in `src/data/vercelOverrides.ts` (`hidden`, `pinned`, `excludePatterns`, custom `title`, `description`, `framework`, `tags`, `image`).
6. If `VERCEL_TOKEN` is missing or the API fails, the site seamlessly displays `src/data/vercelFallback.ts` with a clear server warning.

## Animations & Performance

- **Shared pointer hub (`PointerProvider.tsx`):** A single passive, `requestAnimationFrame`-throttled `mousemove` listener powers the cursor glow, spotlight cards, card tilt, hero multi-depth parallax, and magnetic CTAs with **zero React state updates** on mouse move.
- **Effects included:**
  - First-load SVG stroke intro (`IntroOverlay.tsx`, skipped on repeat visits via `sessionStorage`, `pointer-events-none` / LCP-safe)
  - Masked hero word reveal (`RevealText.tsx`) + animated cyan→purple name gradient + typing roles
  - Hair-safe pop-out hero portrait (`CutoutPortrait.tsx`) with baked WebP rim light (`616×770`, `10%` top headroom), `overflow-visible`, multi-depth mouse parallax, levitation, faint rings & 3 tiny particles
  - Aurora scroll-linked background (`AnimatedBackground.tsx`, 3 pre-blurred `radial-gradient` layers, zero runtime `filter: blur`)
  - Top scroll progress bar (`ScrollProgress.tsx`) + thin cyan tab-switch sweep line
  - Navbar entrance + subtle scroll-shrink (`Navbar.tsx`) + shared-layout `layoutId` active pill
  - Spotlight cards (`--mx`/`--my` CSS variables) + subtle `3°` tilt (`GlassCard.tsx`)
  - Magnetic buttons with shimmer sweep and arrow nudge (`NeonButton.tsx`)
  - Portalized Project Detail Modal (`ProjectDetailModal.tsx`) & Gallery Lightbox (`Lightbox.tsx`) rendered into `document.body` + `ProjectCardSkeleton`
  - Reference-counted scroll lock (`useScrollLock.ts`) preserving scroll position safely across Strict Mode, tab switches, and overlapping modals
  - Desktop-only Cyber Neon custom cursor (`CustomCursor.tsx`) sharing the single `PointerProvider` rAF hub (zero React re-renders)
  - Pausable horizontal skills marquee (`Skills.tsx`)
  - Drawing timeline rails + one-time node pulse (`TimelineItem.tsx`) + Volunteer count-up completion pulse
  - Blur-up/scale image reveal (`GlowImage.tsx`)
- **Off-screen & reduced-motion:** Continuous animations pause automatically off-screen (`useInViewPause.ts`) and when the tab is hidden (`visibilitychange`). Under `prefers-reduced-motion: reduce`, intro, parallax, floating, tilt, magnetic, marquee, cursor glow, custom cursor, and typing are disabled cleanly.
- **How to disable individual effects:** Set `customCursor: false` in `src/data/siteConfig.ts` to disable the custom cursor; pass `tilt={false}` on `GlassCard`; omit `magnetic` on `NeonButton`; remove `<IntroOverlay />` or `<CursorGlow />` in `PortfolioShell.tsx`; or swap `.text-name-gradient-animated` for `.text-name-gradient`.

## Modals, Scroll Lock & Z-Index Scale

- **Modal Portals:** Both `ProjectDetailModal` (`src/components/ui/ProjectDetailModal.tsx`) and `Lightbox` (`src/components/ui/Lightbox.tsx`) render into `document.body` via `createPortal`, keeping them outside `<main>` and any animated `transform` ancestor.
- **Z-Index Scale (`src/app/globals.css`):** `--z-bg: -10` → `--z-cursor-glow: 0` → `--z-content: 10` → `--z-navbar: 50` → `--z-progress: 60` → `--z-intro: 70` → `--z-modal-backdrop: 80` → `--z-modal: 90` → `--z-cursor: 100`.
- **Scroll Lock (`src/components/ui/useScrollLock.ts`):** Reference-counted hook shared by all modals/lightboxes. Uses `overflow-x: clip` on `<body>` (never `overflow-x: hidden`), compensates scrollbar width via `padding-right`, and restores exact previous styles on unmount, Escape, backdrop click, or tab switch.
- **Scrolling Verification Checklist:**
  1. Open and close a Project Detail Modal via X, Escape, backdrop click, and browser Back button; confirm `document.documentElement.style.overflow` and `document.body.style.overflow` are empty and the page still scrolls.
  2. Open and close the Gallery Lightbox and confirm scrolling resumes immediately.
  3. Switch across all 7 tabs and verify each tab resets to top and scrolls with mouse wheel, trackpad, keyboard (`Space`, `PageDown`, arrows), and touch.
  4. Refresh mid-page (including on a `#project-id` hash) and confirm normal scrolling before and after closing the modal.

## Getting Started

```bash
npm install
npm run dev
```

### Quality & Utility Commands

```bash
npm run typecheck
npm run lint
npm run build
npm run start
npm run cv         # Regenerate public/Muhammad_Huzaifa_CV.pdf from /cv
npm run remove-bg  # Remove bg, crop to mid-chest, and bake profile-cutout.webp (10% top headroom)
```

## Contact Form Email Setup (Gmail SMTP)

1. Enable **2-Step Verification** on Google and create a **16-character App Password** at [myaccount.google.com/apppasswords](https://myaccount.google.com/apppasswords).
2. Add to `.env.local` (copy from `.env.example`, never committed):
   ```env
   GMAIL_USER=muhammadhuzaifaaw@gmail.com
   GMAIL_APP_PASSWORD=your-16-char-app-password
   CONTACT_TO=muhammadhuzaifaaw@gmail.com
   ```
3. Restart the server and add the same variables in Vercel **Settings → Environment Variables** for production.
