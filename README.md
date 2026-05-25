# Akhil Achankunju — Portfolio

A premium, modern portfolio for Akhil Achankunju built with **React 18 + TypeScript + Vite + Tailwind CSS + Framer Motion + lucide-react**.

All portfolio content is sourced from a single typed JSON file (`src/data/portfolio.json`) — there is no hardcoded personal data inside components.

---

## Installation

Requires Node.js 18+.

```bash
npm install
```

## Development

```bash
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`).

## Production Build

```bash
npm run build
npm run preview
```

`npm run build` runs TypeScript project references then `vite build`. The static site is emitted to `dist/`.

---

## Folder Structure

```
src/
├── components/
│   ├── Navbar.tsx
│   ├── SocialLinks.tsx
│   ├── HeroSection.tsx
│   ├── AboutSection.tsx
│   ├── EducationSection.tsx
│   ├── SkillsSection.tsx
│   ├── SkillsMarqueeSection.tsx
│   ├── ProjectsSection.tsx
│   ├── ProjectCard.tsx
│   ├── ContactSection.tsx
│   └── Footer.tsx
├── data/
│   └── portfolio.json        ← all editable content
├── hooks/
│   └── usePortfolio.ts
├── types/
│   └── portfolio.ts
├── App.tsx
├── main.tsx
└── index.css
```

---

## Editing `portfolio.json`

Every visible piece of content — name, bio, skills, education, projects, contact, social links — lives in [`src/data/portfolio.json`](src/data/portfolio.json). Edit the JSON and the UI updates automatically.

### Key fields

| Path | Purpose |
| --- | --- |
| `profile.heroHeading` | Large chrome headline on the hero |
| `profile.bio` | Long-form about paragraph |
| `contact.email` / `contact.phone` | Contact card values |
| `social.{github,instagram,linkedin,website}` | Leave **empty string** to hide that icon automatically |
| `education[]` | Timeline entries |
| `skills[]` | Skill categories and chips |
| `marquee[]` | Tech keywords in the scrolling row |
| `projects[]` | Project case studies; set `highlight: true` on the featured one. `gallery[]` accepts multiple image URLs |

The hook `usePortfolio()` returns the parsed data plus:

- `activeSocials` — only social entries with non-empty URLs
- `featuredProject` — first highlighted project

---

## Design System

| Token | Value |
| --- | --- |
| Background | `#0C0C0C` |
| Card | `#121212` |
| Border | `#232323` |
| Accent gradient | `linear-gradient(90deg, #7c3aed, #d946ef, #f97316)` |
| Hero chrome | `linear-gradient(180deg, #646973, #BBCCD7)` |
| Font | `Kanit` (loaded via Google Fonts in `index.html`) |

Tailwind exposes these as `bg-bg`, `bg-card`, `border-border`, `bg-accent-gradient`, `bg-chrome-gradient`. Custom utility `.hero-heading` applies the chrome text gradient; `.no-break` disables mid-word breaking in the About section.

---

## Deployment

### Vercel

1. Push the repo to GitHub.
2. In Vercel → **New Project** → import the repo.
3. Framework preset: **Vite**.
   - Build Command: `npm run build`
   - Output Directory: `dist`
4. Deploy. Custom domains and previews work out-of-the-box.

### Netlify

1. Push the repo to GitHub.
2. In Netlify → **Add new site** → **Import an existing project**.
3. Set:
   - Build Command: `npm run build`
   - Publish Directory: `dist`
4. Deploy. Add a `_redirects` file with `/*  /index.html  200` only if you later add client-side routing.

You can also deploy via CLI:

```bash
# Vercel
npx vercel
npx vercel --prod

# Netlify
npx netlify deploy
npx netlify deploy --prod
```

---

## Accessibility

- Semantic landmarks (`header`, `main`, `section`, `footer`, `nav`).
- Keyboard-friendly focus states.
- ARIA labels on icon-only controls.
- `prefers-reduced-motion` respected — animations and marquee shut off automatically.
- Heading hierarchy: one `h1` in hero, `h2` per section.

---

## License

Personal portfolio — content © Akhil Achankunju. Code is free to fork as a template.
