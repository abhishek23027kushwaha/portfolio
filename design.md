# Design System & Architecture — Reference (`https://prshnt.com/`)

> Visual design specification observed from `https://prshnt.com/` (`Prashant Yadav | AI Engineer & LLM Developer`).

---

## 1. Visual Identity & Color Tokens

The site uses a **high-contrast monochrome dark theme** by default (`html.dark`, `color-scheme: dark`), paired with a Light/Dark theme switcher in the navbar and subtle emerald status indicators.

| Token | Value | Usage |
| --- | --- | --- |
| `--bg` | `#0b0b0b` (`rgb(11, 11, 11)`) | Page background; subtle dark noise/grain texture in Hero |
| `--color-surface` | `#151515` (`rgb(21, 21, 21)`) | Elevated cards, sticky navbar (`bg-surface/80` + `backdrop-blur-md`) |
| `--color-foreground` | `#f7f7f7` (`rgb(247, 247, 247)`) | Primary text and headings |
| `--color-accent` | `#f7f7f7` | High-contrast solid white CTA pills, icon badges, active highlights |
| Status Accent | Emerald / Green | Availability dot, "Currently Building" indicator, active timeline nodes |
| `--color-border` | `rgba(255, 255, 255, 0.12)` | Crisp `1px` hairline borders on cards, pills, and dividers |
| Navbar Shadow | `0 18px 60px rgba(0, 0, 0, 0.16)` | Sticky header elevation |

---

## 2. Typography

| Role | Font Stack | Scale & Styling |
| --- | --- | --- |
| Display & Headings (`--font-display`) | `Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif` | Hero H1: `font-extrabold` (800), uppercase, `leading-[0.92]`<br>Section H2: `3.75rem` (`60px` on `sm+`), `font-extrabold` (800), `line-height: 1.02` |
| Body (`--font-body`) | `Inter, ui-sans-serif, system-ui, sans-serif` | `16px`, `line-height: 24px`, antialiased (`-webkit-font-smoothing: antialiased`) |
| Monospace Eyebrows (`--font-mono`) | `ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace` | Section labels (`// ABOUT_ME`, `// TECH_STACK`, `// SELECTED_WORK`, `// JOURNEY`, `// CAPABILITIES`), `14px`, uppercase, `tracking-[0.24em]` |

---

## 3. Navigation Shell

### Sticky Top Navbar (`position: fixed`, `height: 81px`, `z-50`)
- Translucent dark surface (`bg-surface/80`, `backdrop-filter: blur(12px)`) with a `1px` bottom border (`rgba(255, 255, 255, 0.12)`).
- **3-Column Flex Layout:**
  1. **Left:** Monospace/bold brand mark (`[prshnt.com]`) linking to `/`.
  2. **Center:** Rounded bordered pill containing 5 links (`Home`, `About`, `Projects`, `Contact`, `Resume`) with scroll-linked active pill highlighting.
  3. **Right:** Circular search button (`Cmd+K` / `Ctrl+K`), circular theme toggle button, and solid white pill CTA (`HIRE ME ↗` -> `/contact`).

---

## 4. Page Sections (Top to Bottom)

### 4.1 Hero (`#home`) & Marquee Banner
- **2-Column Split:** Text & CTAs on the left, grayscale/B&W rounded-rectangle portrait (`photo.webp`) on the right, over a subtle noise/grain canvas.
- **Left Stack:**
  - Availability pill with glowing green dot (`OPEN TO AI INTERNSHIPS & FULL-TIME ROLES`).
  - Oversized uppercase H1 with a hand-drawn SVG wavy underline beneath the first name.
  - Subtitle paragraph.
  - Action row: solid white pill (`VIEW PROJECTS ↗`), outlined pill (`VIEW RESUME ↓`), and square rounded white icon buttons (GitHub, LinkedIn).
- **Bottom Marquee:** Full-width inverted **white banner** with black uppercase scrolling text (`LLM ENGINEERING ✦ RAG SYSTEMS ✦ AI AGENTS ✦ ...`).

### 4.2 About (`#about` — `// ABOUT_ME`)
- **2-Column Asymmetric Layout:**
  - **Left:** 3 bio paragraphs + rounded pill card with green dot (`Currently Building: ...`).
  - **Right:**
    - **2×2 Stat Cards Grid** (`250+`, `15+`, `3+`, `20+` with uppercase mono captions).
    - **`What I Do` List:** 3 stacked horizontal cards with left square white icon badges.

### 4.3 Tech Stack (`#skills` — `// TECH_STACK`)
- **Workflow Bar:** 4 horizontal steps (`ARCHITECT`, `EMBED`, `OPTIMIZE`, `DEPLOY`) with white square icons.
- **Category Grid:** 3-column responsive grid of bordered cards (7 categories: Programming Languages, Generative AI & RAG, Backend & Frameworks, Databases & Vector Storage, Frontend, Machine Learning & CV, DevOps & Tools), each containing an icon, uppercase mono title, and rounded tech pill badges.

### 4.4 Selected Work (`#projects` — `// SELECTED_WORK`)
- **3-Column Project Card Grid:** Each card includes a screenshot preview with `VIEW LIVE` hover overlay, project title + GitHub/Live icon links, concise description, and tech stack pills.
- **Bottom CTA:** `VIEW ALL PROJECTS` link (`/projects`).

### 4.5 Experience Timeline (`#experience` — `// JOURNEY`)
- **Interactive Filter Tabs:** 3 pill buttons with item counts (`ALL MILESTONES`, `WORK & PROJECTS`, `HONORS & EDUCATION`).
- **Alternating 2-Column Vertical Timeline:** Central vertical line with glowing green/white circular milestone nodes. Each card features a white pill date badge, top-right icon box, title, description, optional `Verified Certificate ↗` link, and tag pills.

### 4.6 Capabilities (`// CAPABILITIES`)
- **4 Stacked macOS-Window Cards (`01 // CAPABILITY` – `04 // CAPABILITY`):**
  - Top bar with capability index on the left and 3 macOS traffic-light dots (red, yellow, green) on the right.
  - 2-column interior: title, description, and pre-filled `/contact` CTA link on the left; rounded preview image on the right.

### 4.7 Work Together CTA & Footer (`contentinfo`)
- **CTA Region:** Centered eyebrow (`AVAILABLE FOR PROJECTS`), oversized `Let's work` (white) + `together` (muted gray flanked by hairline dividers), and centered circular `↗` button linking to `/contact`.
- **Footer:**
  - Giant ultra-low-opacity background watermark text (`AI ENGINEER`).
  - Top row: brand mark on left, uppercase nav links in center, GitHub & LinkedIn square icon buttons on right.
  - Bottom row (below hairline divider): designer credit & location on left; copyright & `BACK TO START ↗` pill button on right.

---

## 5. Interactive Behaviors & Routing

- **Lenis Smooth Scrolling:** Physics-based smooth scroll across anchor links (`html.lenis.lenis-smooth`).
- **Motion / GPU Transitions:** `transform-gpu` page transitions and scroll-triggered reveals.
- **Command Palette (`Cmd+K` / `Ctrl+K`):** Quick portfolio search modal from the header.
- **Multi-Page Routes:** `/`, `/projects`, `/contact` (accepts pre-filled query parameters from Capabilities), and `/resume` (embedded PDF viewer with zoom/page controls, Download, and Open PDF actions).
