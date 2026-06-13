# Curtus Demo

> **Project:** Curtus product launch video (66 seconds, 7 scenes)  
> **Date:** 2026-06-13  
> **Stack:** Next.js + EditFrame 0.57.18

---

## What I Built

A full product launch video with 7 scenes:
- Animated intro card
- Dashboard, leaderboard, todo demos
- Rooms + study together feature
- Library / white noise finale
- Custom text overlays with spring animations

**Video specs:** 1920x1080, 30fps, H.264 + AAC, ~66s final output

---

## What I Hit

### Video rendering in preview
The timeline shows video thumbnails (so the asset loads), but the preview pane stays dark. Text overlays render fine, but video frames don't display. This blocked me from seeing the final composition before export.

**What I tried:**
- Removed trim props (`sourceIn`/`sourceOut`)
- Tested different prop names (camelCase vs kebab-case)
- Verified the video file is accessible and plays standalone

The video decoding pipeline seems to not be initializing in the preview context. Could be a race condition or canvas renderer issue.

### Export crashes
`npx editframe render` crashes the browser renderer at ~0s with `Target page, context or browser has been closed`. Tried:
- Different scales (0.5, 0.25)
- Rendering just the first 4s
- Experimental native render flag

All failed. Likely cascades from the preview issue — if video won't load in preview, the export renderer can't render it either.

### Type definitions
`sourceIn`/`sourceOut` don't exist on the TypeScript types, but I used lowercase `sourcein`/`sourceout` as a workaround (TypeScript passes, but might not match runtime props).

---

## Why This Matters

These are solvable problems. The core DX is smooth — the composition API is intuitive, the workbench works well. The blockers are in the video pipeline initialization and browser renderer stability. Both are areas that would be satisfying to dig into and fix.

---

## Repo Structure

```
curtus-demo/
├── src/
│   ├── Video.tsx       # Main composition
│   ├── main.tsx        # Entry
│   ├── styles.css      # Animations + styling
│   └── assets/demo.mp4 # Source video
├── package.json
├── vite.config.ts
└── tsconfig.json
```
