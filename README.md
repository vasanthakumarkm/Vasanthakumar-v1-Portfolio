# Vasanthakumar KM — Portfolio

A dark, technical portfolio for an Operations Program Manager and Digital Transformation
Leader. Built with smooth scrolling, restrained motion, and a scripted assistant.

## Live

- Production: https://vasanthakumar-v1-portfolio.vercel.app
- Repository: https://github.com/vasanthakumarkm/Vasanthakumar-v1-Portfolio

Pushes to `main` deploy automatically through Vercel.

## Stack

- React 19 + Vite + TypeScript
- Tailwind CSS v4
- [Lenis](https://lenis.dev) for smooth scroll
- [GSAP](https://gsap.com) + ScrollTrigger for reveals
- `lucide-react` icons
- Type: Space Grotesk, Instrument Serif, JetBrains Mono

## Run

```bash
npm install
npm run dev
```

Build:

```bash
npm run build
npm run preview
```

## Content

Everything the site and the chatbot say lives in **`src/data/profile.ts`**:

- name, role, tagline, location, email, availability
- impact stats and capabilities
- 11 case studies with KPIs, categories, and tags
- career timeline (`roles`)
- education and certifications
- social links

The résumé PDF is served from **`public/Vasanthakumar-KM.pdf`**.

## Chatbot

The assistant is a keyword matcher over **`src/lib/chat.ts`** — no API key, no cost,
no network calls. It answers questions about impact, experience, projects, skills,
education, certifications, availability, and contact details.

To make it real later, replace `getAnswer(input)` with a `fetch` to your API and keep
the component's message shape (`{ id, role, text }`). The UI does not need to change.

## How the motion is wired

`src/App.tsx` creates the Lenis instance with `autoRaf: false` and drives it from
GSAP's ticker inside `LenisGsapBridge`:

```tsx
const lenis = useLenis()
lenis.on('scroll', ScrollTrigger.update)
const tick = (time: number) => lenis.raf(time * 1000)
gsap.ticker.add(tick)
gsap.ticker.lagSmoothing(0)
```

The bridge reads the `useLenis()` context rather than a ref: ReactLenis creates
its instance in an effect, so a sibling `useEffect` that reads `lenisRef.current`
runs too early and leaves `autoRaf: false` with no ticker (wheel scrolling dies).
`LenisGsapBridge` re-runs when the instance arrives. `smoothWheel` is turned off
when `prefers-reduced-motion` is set.

That single loop keeps Lenis and ScrollTrigger in sync. Do not add a second
smooth-scroll library or `scroll-behavior: smooth`.

## Sections

- **Cover** — poster headline, portrait plate, impact rail
- **Ledger** — audited outcomes and market coverage
- **Case Files** — 11 expandable case studies with filters and KPIs
- **Service Record** — five role chapters, education, six certifications, recognition
- **Method** — profile card, biography, principles
- **Contact** — availability, email, LinkedIn, target roles

## Emphasis in copy

`profile.ts` strings support two inline markers, rendered by `Rich` from
`src/components/Chrome.tsx`:

- `[[key term]]` → gold text with a hairline underline
- `{{hard metric}}` → sharp gold chip

```ts
bio: ['... across [[15+ global marketplaces]].'],
highlights: ['... delivered {{52,000+ hours}} per year.'],
```

Plain strings render unchanged, so the chatbot can keep using the same fields.

## Interaction

`src/components/ui/Interactive.tsx` holds two React Bits-style primitives:

- `Magnetic` — CTA links ease toward the pointer, then spring back.
- `Spotlight` — a cursor-tracked gold wash on card panels.

A site-wide custom pointer (`Cursor.tsx`) draws a lime dot with a trailing
reticle. The reticle opens over links, buttons, and any `[data-cursor="hover"]`
target; it is not mounted on touch devices, and the native cursor stays hidden
only on fine pointers. Both are disabled under `prefers-reduced-motion`. Nav
links get a sweeping hairline underline, and case-file rows grow a gold edge on
hover.

## Design

The site is built as *The Operating Ledger*: a cinematic cover wrapped around an
audited record interior.

- Lime `#a3ff6b` is interaction only (active states, links, focus).
- Gold `#c9a84c` (`--color-metric`) marks impact numbers and key terms; lime stays
  interaction-only.
- Section chrome uses numbered headers (`[ CASE_FILES / 003 ]`), mount lines,
  corner ticks, and ghost numerals.
- The Method section borrows the Stackbit card grid: a framed portrait with the
  name, barcode, role, and right-aligned record rows, then biography / principles
  / performance panels.
- The cover cutout lives at **`public/hero.webp`** (half-body, transparent). It
  stays warm monochrome, and a soft colour window follows the pointer across the
  portrait — only the area under the cursor gains colour. The Method card uses
  **`public/portrait.png`** (headshot, transparent, 3:4).

## Deploy

Any static host works: Vercel, Netlify, Cloudflare Pages, GitHub Pages. Build output
is in `dist/`.
