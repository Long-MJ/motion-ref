# MotionRef - AI Friendly Animation Reference Platform

> Browse, select, and communicate animation effects with AI using standardized names and reference code.

MotionRef is a visual animation reference platform that bridges the communication gap between humans and AI when describing animation effects. Browse effects visually, copy the standardized name, and let AI implement precisely.

## Features

- **92 Animation Effects** across 6 categories: Transitions, Feedback, Loading, Micro-interactions, Scroll, and Visual Effects
- **AI-Friendly Naming Convention**: `[scene]_[action]_[direction]_[easing]_[variant]` (e.g., `transition_slide_left_ease_out_page`)
- **Live Preview**: Every effect has an interactive, looping preview
- **Copy-Paste Ready**: One-click copy of AI-friendly names and reference code
- **Skeleton Loading**: Shimmer placeholder while animations load
- **Responsive Design**: Works on both mobile and PC
- **Static Export**: Deploy anywhere (Vercel, GitHub Pages, Netlify, etc.)

## Tech Stack

- [Next.js 16](https://nextjs.org/) with App Router + Static Export
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS 4](https://tailwindcss.com/)
- [Framer Motion](https://www.framer.com/motion/)

## Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production (static export)
npm run build

# Serve static files
npx serve out
```

## Project Structure

```
motion-ref/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout
│   │   ├── page.tsx            # Main page (homepage + detail modal)
│   │   └── globals.css         # Global styles
│   ├── components/
│   │   └── AnimationPreview.tsx # All 92 animation preview components
│   └── data/
│       └── animations.ts       # Animation effect definitions & reference code
├── public/                     # Static assets
├── next.config.ts              # Static export configuration
└── package.json
```

## How It Works

1. **Browse** the animation gallery visually
2. **Select** the effect that matches your needs
3. **Copy** the AI-friendly name (e.g., `feedback_confetti_center_ease_out_button`)
4. **Tell AI**: "I want this effect: `feedback_confetti_center_ease_out_button`, please implement it"
5. AI uses the name to find the reference code and implements precisely

## Animation Categories

| Category | Count | Description |
|----------|-------|-------------|
| Transition | 17 | Page/card transitions (fade, slide, flip, blur...) |
| Feedback | 16 | User interaction feedback (bounce, shake, glow, confetti...) |
| Loading | 15 | Loading indicators (spinner, dots, wave, DNA helix...) |
| Micro-interaction | 16 | Small UI animations (hover, drag, toggle, progress...) |
| Scroll | 14 | Scroll-triggered animations (reveal, parallax, mask...) |
| Visual Effects | 14 | Decorative effects (particles, morph, aurora, firework...) |

## Deployment

The project uses `output: "export"` for static site generation. Deploy to any static hosting:

**Vercel:**
```bash
npx vercel
```

**GitHub Pages:**
```bash
npm run build
# Deploy the `out/` directory
```

**Netlify:**
```bash
npm run build
# Set publish directory to `out`
```

## License

MIT License - see [LICENSE](./LICENSE) for details.
