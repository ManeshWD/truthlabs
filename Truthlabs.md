# Truthlabs Design System

## Company Overview

**Truth Labs** is India's first independent forensic science laboratory, established in 2007 in Hyderabad by a team of retired Directors and experts from Central and State Forensic Science Laboratories. It serves courts, law enforcement agencies, government bodies, corporates, and individuals across India.

- **Headquarters**: Hyderabad, India
- **Founded**: 2007
- **Labs**: Hyderabad, Delhi, Mumbai, Chennai, Bengaluru, Kolkata
- **Cases handled**: 25,000+
- **Clients**: Supreme Court, High Courts, central investigative agencies, corporates, individuals

### Mission
To support truth and justice by providing reliable, scientific forensic services.

### Services
- Forensic analysis & investigation
- Forensic consultancy
- Forensic education & training
- Expert witness testimony
- Legally admissible report preparation

---

## Sources
No external codebase, Figma, or slides were attached. This design system was built from the written brand brief and the Tesla-inspired design direction document provided by the client.

---

## Design Inspiration
The Truthlabs visual identity is inspired by Tesla's design philosophy: radical subtraction, photography-first, extreme whitespace as a luxury signal, and a near-monochrome palette with a single chromatic accent color. The system adapts these principles to a forensic science / legal services context — projecting precision, credibility, and authority.

---

## CONTENT FUNDAMENTALS

### Tone & Voice
- **Authoritative but accessible**: Write like a senior forensic expert explaining something clearly to a judge — precise, measured, never casual
- **Third-person institutional for formal content**: "Truth Labs provides…", "Our experts have…"
- **Direct and evidence-led**: Claims are backed by facts. "25,000+ cases handled" not "thousands of cases"
- **No hyperbole**: Never "world-class" or "cutting-edge" — let credentials speak
- **No emoji**: The brand never uses emoji. The seriousness of forensic science demands restraint
- **No exclamation marks** in professional copy
- **No colloquialisms**: Formal register throughout

### Casing
- **Sentence case** for headlines and CTAs: "Request an analysis" not "REQUEST AN ANALYSIS"
- **Title case** for proper nouns and product names: "Truth Labs", "Forensic DNA Analysis"
- **Lowercase calm**: Confidence expressed through measured lowercase, not uppercase shouting
- **No all-caps** in body text or navigation

### Copy Patterns
- Short, declarative statements: "Science in service of justice."
- Sub-headlines give the fact; body copy gives the context
- CTAs are action-oriented but restrained: "Request a consultation", "View case types", "Submit a sample"
- Navigation labels are noun phrases: "Services", "Case Types", "About", "Contact"

### Examples
- Hero: "Science in service of justice." / "India's first independent forensic laboratory."
- CTA Primary: "Request a consultation"
- CTA Secondary: "View our services"
- Stat callout: "25,000+ cases handled since 2007"
- Section header: "Forensic analysis you can trust in court"

---

## VISUAL FOUNDATIONS

### Color Philosophy
Near-monochrome palette with a single chromatic accent. The emotional weight is carried by photography and whitespace — not color.

| Token | Hex | Usage |
|-------|-----|-------|
| `--color-accent` | `#1A3E7A` | Primary CTA buttons — deep forensic navy (adapted from Electric Blue) |
| `--color-accent-hover` | `#122D5E` | CTA hover/active state |
| `--color-white` | `#FFFFFF` | Page background, panels, nav, secondary buttons |
| `--color-surface-alt` | `#F4F4F4` | Alternate section backgrounds |
| `--color-surface-dark` | `#0E1117` | Dark hero surfaces, overlays |
| `--color-fg-primary` | `#0E1117` | Primary heading text — near-black with cool undertone |
| `--color-fg-secondary` | `#393C41` | Body text — graphite |
| `--color-fg-tertiary` | `#5C5E62` | Sub-links, captions, helper text |
| `--color-fg-placeholder` | `#8E8E8E` | Input placeholders, disabled text |
| `--color-border-light` | `#EEEEEE` | Dividers, subtle borders |
| `--color-border-mid` | `#D0D1D2` | Heavier borders, form outlines |
| `--color-frost` | `rgba(255,255,255,0.75)` | Navigation backdrop on scroll |
| `--color-overlay` | `rgba(14,17,23,0.55)` | Hero image overlays for text legibility |

### Typography
- **Display**: `"DM Sans"` (Google Fonts substitute for Universal Sans Display) — for hero titles and large callouts
- **Text/UI**: `"DM Sans"` — for navigation, body copy, buttons, all UI text
- **Fallbacks**: `-apple-system, BlinkMacSystemFont, Arial, sans-serif`
- **Substitution note**: Universal Sans (Tesla's custom font) is not publicly available. DM Sans is the nearest Google Fonts match — geometric, humanist, engineered feel with similar weight range

| Role | Size | Weight | Line Height |
|------|------|--------|-------------|
| Hero Title | 40px | 500 | 1.20 |
| Section Heading | 28px | 500 | 1.25 |
| Product/Service Name | 17px | 500 | 1.18 |
| Nav Item | 14px | 500 | 1.20 |
| Body Text | 14px | 400 | 1.43 |
| Button Label | 14px | 500 | 1.20 |
| Caption / Sub-link | 13px | 400 | 1.45 |
| Stat Number | 48px | 500 | 1.10 |

### Backgrounds
- **Photography-first**: Full-bleed hero images of laboratories, microscopes, forensic equipment, courtrooms
- **No gradients** on any UI surface — depth via photography and whitespace only
- **No patterns or textures** — whitespace is the luxury signal
- **Two surface colors only**: White (#FFFFFF) and Light Ash (#F4F4F4)
- **Dark overlay** on hero images for text legibility: `rgba(14,17,23,0.55)` max

### Spacing
- **Base unit**: 8px
- **Scale**: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128px
- **Section rhythm**: Viewport-height hero sections; generous vertical padding (64–96px) for content sections
- **Max content width**: 1280px centered

### Border Radius
| Value | Usage |
|-------|-------|
| 0px | Default — most elements, form inputs |
| 4px | Buttons, interactive controls |
| 12px | Photo cards, featured tiles |
| 50% | Dot indicators, avatar circles |

### Shadows & Elevation
- **None by default** — no box-shadows on cards, panels, or nav
- **Level 1**: Frosted glass nav — `rgba(255,255,255,0.75)` + `backdrop-filter: blur(12px)`
- **Level 2**: Modal overlay — `rgba(0,0,0,0.5)`
- Depth is communicated by photography and z-index layering, not shadows

### Animation & Transitions
- **Universal timing**: `0.33s cubic-bezier(0.5, 0, 0, 0.75)` for all interactive states
- **What animates**: `background-color`, `color`, `border-color`, `opacity` only
- **What never animates**: `transform: scale`, translate, rotate on hover — no playful motions
- **Scroll**: No parallax, no scroll-triggered animations — sections transition only via scroll position

### Hover States
- **Buttons (primary)**: Background darkens from `#1A3E7A` → `#122D5E`
- **Buttons (secondary)**: Background lightens, border color shifts
- **Text links**: Underline appears via `box-shadow` transition
- **Nav items**: Subtle background fill on hover (near-transparent)
- **No opacity changes, no scale transforms**

### Cards
- **No borders** — separation via spacing, not lines
- **No shadows**
- **No rounded corners** except photo cards (12px)
- Photo cards: `overflow: hidden`, `border-radius: 12px`, full-bleed image + white text label

### Imagery Tone
- **Cool, clinical, authoritative**: Laboratory environments, forensic instruments, courtroom settings
- **High contrast**: Clean studio lighting, minimal color cast
- **No warm/golden tones** — the brand is cool, precise, analytical
- **No stock-photo smiles** — documentary-style imagery preferred

### Iconography — see ICONOGRAPHY section below

---

## ICONOGRAPHY

No custom icon system exists in the provided materials. The design system uses:

- **Lucide Icons** (CDN: `https://unpkg.com/lucide@latest`) — clean, 1.5px stroke, geometric line icons. These match the brand's precise, minimal aesthetic.
- **Usage**: Navigation utility icons (search, user, help), service category icons, form icons
- **Size**: 20px for UI/nav, 24px for content icons
- **Color**: Matches text hierarchy — `#0E1117` for primary, `#5C5E62` for tertiary
- **No filled icons** — stroke only, consistent weight
- **No emoji** ever used as icons
- **No colored icons** except the single accent `#1A3E7A` for primary interactive icons

### Logo
No logo asset was provided. A text-mark version is used in the system:
- Wordmark: `TRUTH LABS` in spaced uppercase, DM Sans weight 600, letter-spacing 0.15em
- Alternative: `TL` monogram in the same treatment
- Color: `#0E1117` on light, `#FFFFFF` on dark

---

## FILE INDEX

```
/
├── README.md                        ← This file
├── SKILL.md                         ← Agent skill definition
├── colors_and_type.css              ← CSS custom properties: colors, type, spacing
├── fonts/                           ← Font files (DM Sans via Google Fonts @import)
├── assets/                          ← Logos, icons, brand images
│   └── logo.svg                     ← SVG wordmark
├── preview/                         ← Design System card previews
│   ├── colors-primary.html
│   ├── colors-neutral.html
│   ├── colors-semantic.html
│   ├── type-scale.html
│   ├── type-specimens.html
│   ├── spacing-tokens.html
│   ├── border-radius.html
│   ├── elevation-shadows.html
│   ├── buttons.html
│   ├── inputs.html
│   ├── cards.html
│   ├── navigation.html
│   └── logo-lockup.html
└── ui_kits/
    └── website/
        ├── README.md
        ├── index.html               ← Interactive website prototype
        ├── Nav.jsx
        ├── Hero.jsx
        ├── ServicesSection.jsx
        ├── StatsSection.jsx
        └── Footer.jsx
```
