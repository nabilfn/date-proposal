# A Little Invitation ❤️

A premium romantic date-proposal website built with **Next.js 15 (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**.

## Quick start

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Make it yours (one file!)

Almost everything is editable in **`app/data.ts`**:
- `dateInfo` — date, time, location, dress code, note, and the **countdown `target`**
- `timeline` — the hour-by-hour plan
- `memories` — polaroid photos (swap `src` for your own — see below)
- `adventure` — the route stops

### Add your own photos
1. Drop images into `public/images/` (e.g. `coffee.jpg`).
2. In `app/data.ts`, set `src: "/images/coffee.jpg"`.

### Add background music
Place an MP3 at `public/music/romantic.mp3`. The toggle is top-right.
(Browsers block autoplay — music starts on the first click of the toggle.)

## Deploy to Vercel
1. Push this folder to a GitHub repo.
2. Import it on https://vercel.com — framework auto-detects as Next.js.
3. Deploy. Done.

No environment variables needed.

## Features
Loading screen · scroll progress bar · floating hearts · glassmorphism · scroll-fill timeline · polaroid gallery · adventure route · live countdown · confetti on YES · music toggle · dark mode · SEO metadata · fully responsive.
