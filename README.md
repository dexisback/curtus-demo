# Curtus Product Launch Demo

A product launch demo video for [Curtus](https://github.com/dexisback/curtus) — built with Editframe.

## About

This is a 66-second product demo video showcasing the Curtus app's key features:
- **Dashboard** — Your entire workflow at a glance
- **Leaderboard** — Compete and climb the ranks
- **Todo** — Tasks that actually stick
- **Rooms** — Study together, live
- **Library** — White noise and deep focus
- **White Noise** — Built-in ambient sounds

## Video Specs

| Property | Value |
|----------|-------|
| Duration | 66 seconds |
| Resolution | 1920x1080 (1080p) |
| Frame Rate | 30fps |
| Format | MP4 (H.264 + AAC) |
| Style | Warm film-grade, spring motion, micro-interactions |

## Tech Stack

- [Editframe](https://editframe.com/) — Video composition engine
- [React](https://react.dev/) — UI components
- [Tailwind CSS](https://tailwindcss.com/) — Styling
- [Inter](https://fonts.google.com/specimen/Inter) — Typography

## Getting Started

### Prerequisites

- Node.js (v18+)
- FFmpeg

### Install

```bash
npm install
```

### Preview

```bash
npm start
```

Then open `http://localhost:5173/` in your browser.

### Render

```bash
npm run render
```

This outputs `output.mp4` in the project root.

## Project Structure

```
curtus-demo/
├── src/
│   ├── Video.tsx          # Main composition (7 scenes)
│   ├── main.tsx           # TimelineRoot entry
│   ├── styles.css         # Spring animations, color grading
│   └── assets/
│       ├── demo.mp4       # Source demo video (145.2s)
│       └── demo-audio.aac # Extracted audio track
├── index.html             # HTML entry with Inter font
├── package.json
├── vite.config.ts
└── tsconfig.json
```

## Source Video

The demo video was recorded from the actual Curtus app and contains:
- Dashboard, Leaderboard, Todo, Rooms, Library pages
- Sidebar navigation ("Create New" button, White Noise toggle)
- Button click sounds
- Cursor movements

## Design Notes

- **Color palette**: Warm clay (#c79a7a), sage (#8b9d83), off-white (#f6f4f0)
- **Typography**: Inter font (premium, modern, Gen-Z feel)
- **Motion**: Spring animations, micro-interactions, zoom-in/zoom-out
- **Lingo**: "Built for the grind", "Stay locked in", "Your desk. Your rules."
- **Avoided**: Red/blue/purple/golden, sloppy square demos, generic SaaS vibes

## Known Issues

See [REPORT.md](./REPORT.md) for a detailed technical report on Editframe rendering issues encountered during this project.

## License

MIT

## Credits

- Built by [dexisback](https://github.com/dexisback)
- Demo video source: Curtus app
