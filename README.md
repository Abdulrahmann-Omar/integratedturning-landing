# Integrated Turning — Landing Page

Bilingual (EN / AR) one-page landing for **Integrated Turning**, a CNC machining factory in Sajaa, Sharjah, UAE. WhatsApp-driven lead generation, cinematic video-background hero, deployed at https://integratedturning.com.

Built with **Astro + Tailwind + minimal vanilla JS**. Static output, hosted on **Cloudflare Pages**.

---

## Quick start

```bash
npm install
npm run dev          # http://localhost:4321
npm run build        # static output → dist/
npm run preview      # preview the production build
```

Requires Node >= 18.

## Project layout

```
src/
├── pages/
│   ├── index.astro          ← English (/)
│   └── ar/index.astro       ← Arabic  (/ar/) — RTL
├── layouts/Base.astro       ← <html>, <head>, scroll-reveal observer
├── components/              ← Hero, Services, Materials, Industries,
│                              WhyUs, Gallery, Contact, Header, Footer,
│                              LangToggle, WhatsAppFab, Logo
├── i18n/
│   ├── config.ts            ← SITE constants (phone, email, links)
│   ├── en.json              ← English copy
│   └── ar.json              ← Arabic copy
└── styles/global.css        ← Tailwind layer + global styles

public/
├── videos/                  ← hero-1080.webm, hero-720.mp4, hero-poster.webp
├── photos/                  ← 01.jpg ... 06.jpg (gallery)
└── favicon.svg
```

## How to update common things

### Change WhatsApp number, phone, email, or address
Edit **`src/i18n/config.ts`** — single source of truth, used everywhere on the page.

### Change EN or AR copy
Edit `src/i18n/en.json` or `src/i18n/ar.json`. Structure is identical between the two — keep them in sync.

### Swap the hero video
Drop the new files into `public/videos/` with the exact names:
- `hero-1080.webm` (main loop)
- `hero-720.mp4` (iOS Safari fallback)
- `hero-poster.webp` (first frame)

See `public/videos/.gitkeep` for the recommended `ffmpeg` encode commands.

### Replace gallery photos
Drop `01.jpg` through `06.jpg` into `public/photos/`. Aspect ratios are set in `src/components/Gallery.astro` — first and sixth are tall (4:5), rest are landscape/square.

## Deployment — Cloudflare Pages

1. **Cloudflare → Pages → Create → Connect to Git** → pick this repo.
2. Build settings:
   - Framework preset: **Astro**
   - Build command: `npm run build`
   - Build output: `dist`
   - Node version: `20` (set `NODE_VERSION=20` in Environment Variables if needed)
3. **Custom domains:** add `integratedturning.com` and `www.integratedturning.com`.
4. **Namecheap → Domain → Nameservers:** switch to Cloudflare's nameservers (Cloudflare gives them after step 3).
5. Wait for DNS propagation (5–60 min). SSL is automatic.

Each push to `main` redeploys.

## Handover notes for the client

- **Domain ownership:** `integratedturning.com` is registered under the client's Namecheap account (client email).
- **GitHub repo:** transferred to client's GitHub on handover (or kept under developer's account with client as collaborator — by agreement).
- **Cloudflare account:** primary email is the client's; developer is a collaborator for ongoing maintenance.
- **Email:** the contact address `contact@integratedengturning.com` lives on a separate, pre-existing domain — this site does not own that mailbox.
- **WhatsApp:** if the number changes, update `whatsappNumber` and `whatsappDisplay` in `src/i18n/config.ts` and push — Cloudflare auto-deploys.

## Verification checklist (pre-launch)

- [ ] `https://integratedturning.com` resolves with valid SSL
- [ ] `www.integratedturning.com` redirects to apex (or vice versa)
- [ ] EN <-> AR toggle preserves scroll, flips RTL/LTR
- [ ] Hero video autoplays muted on iOS, Android, desktop
- [ ] Hero falls back to poster on `prefers-reduced-motion`
- [ ] WhatsApp CTA opens chat with `+971564476673`
- [ ] Map opens in Google Maps app on tap
- [ ] FB + IG icons open correct pages in new tab
- [ ] Lighthouse mobile: Performance >= 85, Accessibility >= 95
- [ ] Tested on iPhone Safari, Android Chrome, desktop Chrome at 1440 / 1024 / 375 px
