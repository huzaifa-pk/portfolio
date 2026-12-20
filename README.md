# Muhammad Huzaifa — Personal Portfolio

A single-page, tab-based neon glassmorphic portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **lucide-react**.

## Sections & Features

- **7-Tab Floating Glassmorphic Navbar**: `Home`, `Experience`, `Volunteer`, `Projects`, `Skills`, `Gallery`, `Contact` — sliding `layoutId` active indicator, keyboard-accessible tabs, and zero-overflow responsive layout.
- **Refined Design System**: Deep dark background (`#050505`), toned-down cyan/violet neon accents, mouse-parallax morphing gradient orbs, subtle desktop cursor-following glow, and `prefers-reduced-motion` support.
- **3D Hero Cutout Portrait**: Head-to-mid-chest transparent PNG cutout with soft single-hue cyan/violet rim light, thin 1px gradient glass border, gentle head pop-out with navbar clearance, smooth bottom fade, mouse tilt, and subtle levitation.
- **Strictly Separated Experience & Volunteer Tabs**:
  - `Experience`: Professional internships (HCDO, Glaxit), Education (PAF-IAST, HITEC), and Coursera Certifications.
  - `Volunteer`: PKR 2 Million (2025–2026) collective fundraising highlight, PWS / GDGoC / Student Ambassador timeline, and impact/awards cards.
- **Projects**: Filterable (`All` / `Tech` / `Community`) grid with toned-down `GlowImage` thumbnails.
- **Skills**: Categorized glowing badges, animated **Languages** proficiency bars, and **Hobbies** icon cards.
- **Gallery**: Masonry layout of `GlowImage` items with keyboard-navigable Lightbox (`Esc`, arrows, click-outside).
- **Downloadable A4 CV (`public/Muhammad_Huzaifa_CV.pdf`)**: Print-optimized `/cv` route rendered automatically to PDF via `npm run cv`.
- **Gmail SMTP Contact Form (`/api/contact`)**: Delivers messages directly to `muhammadhuzaifaaw@gmail.com` with validation, honeypot spam protection, rate limiting, and `mailto:` fallback.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

> On Windows PowerShell where script execution policy blocks `npm.ps1`, use `npm.cmd` and `npx.cmd`.

### Build & Quality Commands

```bash
npm run typecheck
npm run lint
npm run build
npm run cv
```

## How to Customize

All editable content lives in `src/data/`:

| File | What to Edit |
|---|---|
| `src/data/siteConfig.ts` | Name, bio, rotating roles, location, tagline, CV path, email, socials, Home stats, awards |
| `src/data/experienceData.ts` | Professional internships & Coursera certifications |
| `src/data/educationData.ts` | University & school education entries |
| `src/data/volunteerData.ts` | Fundraising highlight, volunteer leadership timeline & impact cards |
| `src/data/projectsData.ts` | Project cards, tags, thumbnails, Live & GitHub URLs |
| `src/data/skillsData.ts` | Skill categories, Languages & Hobbies |
| `src/data/galleryData.ts` | Gallery image paths, captions, categories & masonry dimensions |

### Swap Your Profile Photo

1. Replace `public/images/profile-original.jpg` with your new portrait photo (used naturally on `/cv`).
2. Re-run background removal (saves full cutout to `profile-full.png` and head-to-mid-chest crop to `profile.png` + `profile.webp`):
   ```bash
   npm run remove-bg
   ```
   (Optional Python alternative: `python scripts/remove-bg.py`.)
3. Regenerate your CV PDF after changing the photo or any data file:
   ```bash
   npm run cv
   ```

### Contact Form Email Setup (Gmail SMTP)

Messages are sent to **`muhammadhuzaifaaw@gmail.com`** using Nodemailer over Gmail SMTP (`smtp.gmail.com`, port `465`, SSL). Credentials stay strictly server-side in `.env.local` (never committed or exposed to the browser).

1. **Enable 2-Step Verification** on your Google account:
   - Go to [Google Account → Security](https://myaccount.google.com/security).
   - Turn on **2-Step Verification**.
2. **Create a Gmail App Password**:
   - In Google Account Security, search for **App passwords** (or visit `https://myaccount.google.com/apppasswords`).
   - Create a new App Password (e.g., name it `Portfolio Contact Form`).
   - Copy the generated **16-character password**.
3. **Create `.env.local`** in the project root (copy from `.env.example`):
   ```env
   GMAIL_USER=muhammadhuzaifaaw@gmail.com
   GMAIL_APP_PASSWORD=paste-your-16-char-app-password-here
   CONTACT_TO=muhammadhuzaifaaw@gmail.com
   ```
4. **Restart the dev server** (`npm run dev`) so Next.js loads the new environment variables.
5. **Production Deployment (e.g., Vercel)**:
   - Add the exact same three environment variables (`GMAIL_USER`, `GMAIL_APP_PASSWORD`, `CONTACT_TO`) in your hosting dashboard under **Settings → Environment Variables**, then redeploy.

If `GMAIL_APP_PASSWORD` is missing, `/api/contact` fails gracefully with HTTP `503` and prompts the visitor to use the **Open Email App** (`mailto:`) button instead of crashing.

### Dynamic Footer Timestamp (GitHub Updates)

The footer automatically displays the **date and time of the latest website update** via `/api/last-updated`:
- On **GitHub / Vercel deployments**, it auto-detects the repository from Vercel's `VERCEL_GIT_REPO_OWNER`/`VERCEL_GIT_REPO_SLUG` (or local `git remote origin`) and fetches the latest commit timestamp and short SHA directly from the GitHub API (cached for 5 minutes via `revalidate: 300`).
- You can also set `GITHUB_REPO=owner/repo` in `.env.local` (or `githubRepo` in `src/data/siteConfig.ts`). For private repos, add `GITHUB_TOKEN`.
- When no Git repo is linked yet, it falls back cleanly to the local build/git timestamp.
