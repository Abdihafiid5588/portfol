# Futuristic Portfolio (Vite + React + Tailwind + Framer Motion + GSAP)

A production-ready, accessible developer portfolio featuring a calm futuristic aesthetic: deep navy canvas, glass cards, neon accents, scroll-driven parallax, and micro-interactions.

## Quick start

```bash
npm ci
npm run dev
npm run build
npm run preview
```

## Environment toggles

Create a `.env` file at the project root and set any of the following:

- `VITE_ENABLE_PARTICLES=false` — disable canvas particles
- `VITE_PARALLAX_INTENSITY=0.6` — tweak parallax strength (0–1)
- `VITE_PREFER_REDUCED_MOTION=true` — debug reduced-motion behavior

## Where to change colors and fonts

- Design tokens and utilities: `src/styles/index.css`
- Tailwind theme: `tailwind.config.cjs`
- Replace fonts: `public/fonts/` (update preloads in `index.html` if filenames change)

## Production and performance

- Images: use the optional optimizer script to generate AVIF/WebP and responsive sizes.
  - Place originals in `public/images/src` and run:
  
    ```bash
    npm run optimize-images
    ```

- Heavy components are lazy-loaded (Particles, Project modal).
- Fonts are preloaded and set to `font-display: swap`.

## Accessibility

- Real `<h1>` in hero and logical heading order.
- All interactive elements are keyboard-focusable with visible `:focus-visible` styles.
- Modals: `aria-modal="true"`, Escape to close, focus trapping, and focus return to trigger.
- `prefers-reduced-motion` respected: scroll/pointer parallax and particles are disabled.
- Contact form: inline validation; success/sr message via `aria-live="polite"`.

## Replace resume

Put your resume at `public/resume.pdf` and ensure any links to it point correctly.

## Tech stack

- Vite 5, React 18
- TailwindCSS 3 (JIT)
- Framer Motion (micro-interactions and shared layout transitions)
- GSAP + ScrollTrigger (scroll-driven parallax and timelines)

## Folder structure (key)

- `src/components` — Header, Footer, cards, modal, particles, small UI pieces
- `src/sections` — Hero, Projects grid, Skills, About, Contact
- `src/utils` — small hooks and helpers
- `src/styles/index.css` — Tailwind layers + CSS variables + helpers
- `scripts/optimize-images.js` — optional `sharp` based image optimizer

## Notes

- Most images use gradients or SVG data URIs by default. Replace with real images and use the `buildSrcSet` helper to set responsive `srcset`s.
- GSAP contexts are cleaned up on unmount.
