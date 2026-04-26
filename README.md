# Set Free to Serve

> Field dispatches from Abraham Ivie and Neal Iqbal — missionaries serving in Thailand.
> **Faith · Freedom · Missions.**

A bold, editorial single-page website for the Set Free to Serve missionary work in Thailand. Built as a "field journal" with an aggressive black / white / red palette, sharp serif typography, scroll-triggered typewriter animations, and an asymmetric photo essay drawn from sister ministries across the country.

**Live repo:** https://github.com/Plaguesfire/setfree

---

## Author / Developer

**Plaguesfire** — author, designer, and sole developer of this site.
GitHub: [@Plaguesfire](https://github.com/Plaguesfire)

All design decisions, component architecture, animation work, and the editorial identity (palette, typography, voice) were authored by Plaguesfire. The repository is maintained at https://github.com/Plaguesfire/setfree.

---

## What's in here

```
Setfree/
├── README.md                  ← this file
├── .gitignore
├── CLAUDE.md                  ← agent / workflow notes (WAT framework)
├── favicon/                   ← legacy favicon assets (not used by the site)
├── images/                    ← source / staging photos before they enter the site
└── website/                   ← the Next.js site itself
    ├── app/
    │   ├── layout.tsx         ← fonts, ThemeProvider, root <html>
    │   ├── page.tsx           ← composes all sections
    │   ├── globals.css        ← design tokens (light + dark) + base layer
    │   └── icon.svg           ← S/F favicon (black S + red F)
    ├── components/
    │   ├── header.tsx
    │   ├── hero-section.tsx
    │   ├── marquee-bar.tsx
    │   ├── mission-section.tsx
    │   ├── gallery-section.tsx
    │   ├── team-section.tsx
    │   ├── thailand-section.tsx
    │   ├── donate-section.tsx
    │   ├── footer.tsx
    │   ├── type-on-scroll.tsx ← per-character typewriter on scroll
    │   ├── theme-provider.tsx
    │   └── ui/                ← shadcn primitives (mostly unused)
    ├── public/                ← all images served by the site, plus hero.mp4
    ├── package.json
    └── pnpm-lock.yaml
```

---

## Tech stack

| Layer | Choice | Notes |
|---|---|---|
| Framework | **Next.js 16** (App Router, Turbopack) | RSC + client components |
| Language | **TypeScript** | Strict mode |
| Styling | **Tailwind CSS v4** | Tokens via `@theme {}` block in `globals.css` |
| Animation | **Framer Motion** | Scroll-triggered reveals, typewriter, hero parallax |
| Fonts | **Playfair Display** (display), **Geist** (sans), **Geist Mono** (mono), **Instrument Serif** (italic accents) | All via `next/font/google` |
| Theming | **next-themes** + manual `.dark` class toggle | Persisted to `localStorage` |
| Package mgr | **pnpm** | Lockfile committed |

No backend. No database. No CMS. The site is a single composed page rendered statically.

---

## Design system

The site lives inside a tightly scoped editorial palette. All color decisions flow from CSS custom properties defined in `app/globals.css` so that flipping the entire site between light and dark mode is one variable swap.

### Light mode

| Token | Hex | Usage |
|---|---|---|
| `--color-parchment` | `#ffffff` | Base background |
| `--color-parchment-deep` | `#f4f4f4` | Footer / alt surface |
| `--color-bone` | `#fafafa` | Subtle alt section bg |
| `--color-ink` | `#0a0a0a` | Primary text, dark slabs (donate) |
| `--color-ink-soft` | `#2a2a2a` | Body copy |
| `--color-ink-muted` | `#6b6b6b` | Eyebrows, captions, meta |
| `--color-rule` | `rgba(10,10,10,0.14)` | Hairlines, dividers |
| `--color-terracotta` | `#d42a2a` | The single accent — used for emphasis words, hover states, dot indicators |
| `--color-terracotta-deep` | `#a51d1d` | Pressed / hover state of the accent |

### Dark mode (`html.dark`)

Inverts to **black-dominant** with white as the secondary surface and a brighter red (`#ef4444`) for legibility on black. Both modes carry a fixed dotted-grid texture on `<body>` (grey-on-white in light, white-on-black in dark) — sections use `background-color: transparent` so the grid reads through the entire page.

### Typography

- **Display headlines** — Playfair Display, `font-weight: 300`, tight tracking. Used for the section h2s, hero headline, missionary names.
- **Body** — Geist sans-serif. Roughly `text-lg` / `text-xl` with `leading-relaxed`.
- **Eyebrows / metadata / captions** — Geist Mono, `0.62-0.70rem`, uppercase, letter-spacing `0.22-0.30em`. This is the "field journal" voice — coordinates, plate numbers, chapter markers, attribution.
- **Italic accents** — Instrument Serif italic, used sparingly for human names (Abraham Ivie, Neal Iqbal) in the hero copy and for the marquee bar phrases.
- Ligatures are **disabled** globally (`font-variant-ligatures: none`) to prevent the `fi`/`fl` glyphs from fusing in display text.

### Geometry

- **Sharp 0-radius edges** everywhere. All shadcn primitives' `--radius-*` tokens are zeroed out in `@theme`. Buttons are square slabs, image plates are square-cornered.
- **12-column grid** with generous left/right gutters (`px-6 lg:px-10`) and a `max-w-[1400px]` container.
- **Asymmetric layouts** — section h2s often occupy `col-span-4`/`col-span-5` while the body copy starts at `col-start-6`/`col-start-7`. Headlines and copy never span the full width.
- **Editorial chapter markers** — every section opens with `§ Chapter Two` etc. in mono small caps with a hairline `rule-bar`.

---

## Section breakdown

| Section | Component | Notes |
|---|---|---|
| **Header** | `header.tsx` | Fixed, transparent → `bg-parchment/85` blur on scroll. Logotype, numbered nav, coordinates, theme toggle, square Give CTA with red accent dot. Mobile menu sheet. |
| **Hero** | `hero-section.tsx` | `min-h-[100svh]`. Asymmetric grid: text block left, autoplaying `/hero.mp4` right with mask reveal animation. Edge metadata strips top + bottom (volume, dispatch number, coordinates, "Live from the field" pulse). Per-word staggered headline reveal. |
| **Mission** | `mission-section.tsx` | "Our mission, in four words." Numbered ledger of the four values (Faith / Freedom / Missions / Discipleship) with red rule-bar accent. |
| **Gallery** | `gallery-section.tsx` | "Scenes from the field." 13-plate asymmetric grid of photos from sister ministries. Hover zoom + monospace caption overlay. Subhead clarifies attribution: "Photos courtesy of sister ministries across Thailand." |
| **Team** | `team-section.tsx` | Abraham Ivie + Neal Iqbal portraits. Per-character typewriter on missionary names + bios when scrolled into view. |
| **Thailand** | `thailand-section.tsx` | "A nation ready for hope." Field plate image + 3-stat ledger (0.5% Christian, 70M+ population, Eternal impact). |
| **Donate** | `donate-section.tsx` | Black slab section with paper-grain overlay. Square red Give CTA + outlined Contact CTA. Missionary avatar pair. Tax-deductible note. |
| **Footer** | `footer.tsx` | Wordmark, faith·freedom·missions tagline, index links, correspondence, copyright + "Printed in faith · Bound for Thailand." |

### Marquee bar

`marquee-bar.tsx` is built but not currently mounted on the page. It loops infinite phrases (`FAITH · FREEDOM · MISSIONS · GO YE INTO ALL THE WORLD · MARK 16:15`) in either ink, terracotta, or jade variants. Drop `<MarqueeBar />` into `app/page.tsx` between any two sections to use it.

---

## Animations

Every motion choice is driven by Framer Motion and a single ease curve `[0.22, 1, 0.36, 1]` for cohesion.

- **Hero word reveal** — each word in "Set Free to Serve." rises from 110% Y to 0%, 120ms apart.
- **Hero image mask** — a parchment rectangle scales from `scaleY: 1` to `0` on top of the video, 1.2s.
- **Section heading typewriter** — `type-on-scroll.tsx` is a generic component that takes `segments: { text, className?, br? }[]`, splits each text segment into words (kept atomic with `whitespace-nowrap`), then into characters wrapped in `motion.span`. It uses `useInView` with `amount: 0.5` and a `-10% 0px -10% 0px` margin so it triggers when the heading hits middle-of-viewport. **It is not `once: true`** — when the heading scrolls out of view, the chars stagger out in reverse. Per-character stagger is ~18ms in, ~6ms out.
- **Mission/Thailand ledger items** — fade-up with index-staggered delay (`i * 0.08`).
- **Team bios** — `whileInView` containers with `staggerChildren` for number → name → role → bio.
- **Gallery plates** — fade-up with `i * 0.06` stagger and slow hover scale (900ms, scale 1.04).

---

## Theme toggle

Implemented inline in `header.tsx` (not via `next-themes` despite the package being installed — kept for the `ThemeProvider` wrapper in `layout.tsx` only). The toggle reads/writes `localStorage["theme"]` and adds/removes the `dark` class directly on `document.documentElement`. The mobile menu doesn't expose the toggle yet.

To extend:

```tsx
const toggleTheme = () => {
  const next = !isDark
  setIsDark(next)
  document.documentElement.classList.toggle("dark", next)
  localStorage.setItem("theme", next ? "dark" : "light")
}
```

---

## Photo attribution

The gallery photos in `website/public/` (talk-jesus.jpg, kids.jpg, missions-grp.jpg, thai-girls.jpg, nuns.jpg, thai-food.jpg, rural-thailand.jpg, udon-outreach.jpg, feeding-poor.jpg, people-praying.jpg, praying-for-people.jpg, bridge-fellowship.jpg, worship.jpg) **belong to sister ministries operating in Thailand**. They are presented descriptively, not as Set Free to Serve's own work. The gallery subhead and caption tone deliberately avoid first-person possessive language.

The portrait images (Abraham, Neal) are loaded from a separate origin (`https://nexusstack.vip/...`) — see `next.config.mjs` for the allowed `images.remotePatterns` config if you need to add more origins.

The hero video (`/hero.mp4`) is a building correction reel for visual texture; replace it by dropping any other `.mp4` at `website/public/hero.mp4`.

---

## Local development

```bash
cd website
pnpm install
pnpm dev
```

The dev server starts on `http://localhost:3000` (or `:3030` if 3000 is taken — Turbopack will tell you). Hot reload works for component edits and CSS token changes; font and `next/font` config changes require a server restart.

### Useful scripts

```bash
pnpm dev        # dev server (Turbopack)
pnpm build      # production build
pnpm start      # serve production build
pnpm lint       # eslint
```

### Environment

No environment variables are required for the site to run. `.env*.local` files are gitignored.

---

## Deployment

The site is a static-first Next.js 16 App Router project, ready to deploy to Vercel with zero config:

1. Push to `main` (already done).
2. Import the repo at https://vercel.com/new.
3. Set root directory to `website/`.
4. Build command: `pnpm build`. Output: `.next` (auto-detected).

Other targets (Cloudflare Pages, Netlify, self-hosted Node) work — Next 16 supports the standard runtime adapters.

---

## Roadmap / things I'd still touch

- [ ] Mobile theme toggle (currently only in the desktop right cluster).
- [ ] Convert the hero video to AV1 / H.265 with a JPG poster fallback for slow connections.
- [ ] Add `/give` redirect or proper Stripe-hosted donation page in place of the current external link.
- [ ] Write an actual `<Head>` social-share image (`opengraph-image.tsx`) — currently using the favicon only.
- [ ] Wire the marquee bar into the page if/when desired.
- [ ] Add reduced-motion variants for the typewriter (currently always on).

---

## License & usage

This codebase is the property of **Plaguesfire** and the Set Free to Serve ministry it was built for. Photos belong to their respective sister ministries in Thailand. Do not redistribute without permission.

— Built by **Plaguesfire** · 2026
