# Project rules

Dark, technical portfolio + scripted assistant. Read this before editing.

## Stack (pinned — do not upgrade without asking)

- React 19 + Vite + TypeScript
- Tailwind CSS v4 via `@tailwindcss/vite` (theme tokens in `src/index.css`)
- Lenis `1.3.30`
- GSAP `3.15.1` + `@gsap/react` `2.1.2`
- React Bits components are **vendored source** in `src/components/ui/`
- Icons: `lucide-react`

## Lenis rules

- Lenis is the ONLY smooth-scroll engine. Never add GSAP `ScrollSmoother`,
  `locomotive-scroll`, or CSS `scroll-behavior: smooth`.
- Keep `autoRaf: false` and drive `lenis.raf(time * 1000)` from `gsap.ticker`
  (see `src/App.tsx`). Do not change this wiring.
- Any nested scrollable element (chat log, modal, code block) must have
  `data-lenis-prevent`.
- Programmatic scrolling uses `lenis.scrollTo(...)`, never `window.scrollTo`.
- Anchors are handled by `anchors: true`; use `scroll-mt-24` on sections.

## GSAP rules

- Register plugins once at module scope.
- Use `useGSAP` from `@gsap/react` in components; it cleans up automatically.
- Check `prefers-reduced-motion` before animating, or use `gsap.matchMedia()`.
- Do not invent GSAP properties, eases, or plugin names. The docs are at
  https://gsap.com/docs — if unsure, read them or ask.
- Do not animate `top`/`left`/`width`; animate `transform` and `opacity`.

## React Bits rules

- Components are copied source, not an npm package. Never import from
  `react-bits` or `@react-bits/*` at runtime.
- Add another one with:
  `npx shadcn@latest add @react-bits/<Name>-TS-TW`
- Keep them in `src/components/ui/`. Adapt props at the call site; avoid
  rewriting internals unless necessary.

## Content

- All copy and data lives in `src/data/profile.ts`.
- Chatbot answers and keywords live in `src/lib/chat.ts`.
- Do not hardcode a name, email, or project inside a component.

## Checks

- Run `npm run build` after changes. It runs `tsc -b` and the Vite build.
- Keep the bundle lean: this is a portfolio, not a demo reel. Three tasteful
  effects beat ten.
