# Monz Creative School — Deployment Guide

## Stack

- **Framework**: TanStack Start (SSR React)
- **Build target**: Cloudflare Workers + Assets
- **Build tool**: Vite + `@cloudflare/vite-plugin`

## Build & Deploy

### 1. Local Development
```bash
npm run dev
```

### 2. Production Build (local)
```bash
npm run build
```
Outputs:
- `dist/client/` — static assets served by Cloudflare
- `dist/server/` — Worker bundle + generated `wrangler.json`

### 3. Deploy to Cloudflare Workers
```bash
npm run deploy
```
This runs `npm run build` then `wrangler deploy --config dist/server/wrangler.json`.

> **First time?** You need to log in first: `npx wrangler login`

---

## Cloudflare Dashboard Deployment (CI/CD via GitHub)

### Option A: Cloudflare Pages (Recommended)

1. Go to [Cloudflare Dashboard → Workers & Pages](https://dash.cloudflare.com/)
2. Create a new **Pages** project connected to GitHub repo `Yashwanthnaidus/AVGC-Website`
3. Set build settings:
   - **Build command**: `npm run build` (run from `pixelforge-academy/`)
   - **Build output directory**: `dist/client`
   - **Root directory**: `pixelforge-academy`
4. Add a **Worker** for SSR by pointing to `dist/server/index.js` — or use Cloudflare's auto-detection

### Option B: Manual wrangler deploy

```bash
# Login once
npx wrangler login

# Build + deploy in one command
npm run deploy
```

---

## 404 Fix

This app uses **SSR** (Server-Side Rendering) via Cloudflare Workers — **every route is handled by the Worker**, so there are no 404s from direct URL access. The Worker serves the correct page for `/courses`, `/apply`, `/showreel`, etc.

If you're seeing 404s, it means:
1. You're deploying to a **static host** (Netlify/Vercel) instead of Cloudflare Workers
2. The Worker is not running (check Cloudflare dashboard)

## Environment Variables

Create a `.dev.vars` file locally (never commit this):
```
# Add any required secrets here
```

## Project Structure

```
pixelforge-academy/
├── src/
│   ├── routes/           # File-based routes (TanStack Router)
│   │   ├── __root.tsx    # Root layout + meta tags
│   │   ├── index.tsx     # Home page (/)
│   │   ├── courses.tsx   # /courses
│   │   ├── apply.tsx     # /apply
│   │   ├── showreel.tsx  # /showreel
│   │   ├── syllabus.tsx  # /syllabus
│   │   └── antigravity.tsx # /antigravity
│   ├── components/       # Reusable UI components
│   ├── styles.css        # Global Tailwind v4 styles
│   ├── router.tsx        # Router factory
│   ├── server.ts         # Cloudflare Worker entry
│   └── start.ts          # TanStack Start instance
├── vite.config.ts        # Vite build config (standalone, no Lovable dep)
├── wrangler.jsonc        # Cloudflare Workers config
└── package.json
```
