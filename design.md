# Design Document — 3D Portfolio

## 1. Overview

This project is an interactive 3D developer portfolio built with **Next.js 16 (App Router, Turbopack)**, **React 19**, **TypeScript**, **Tailwind CSS**, and **Three.js / React Three Fiber**. It combines a scroll-driven 3D keyboard centerpiece with a full-stack portfolio site featuring an MDX blog, an interactive résumé viewer, real-time multiplayer presence/chat via Socket.IO, a built-in 2D/canvas mini-game, and a contact form backed by Resend.

---

## 2. Tech Stack

| Layer | Technologies |
| --- | --- |
| Framework & Routing | Next.js `16.2.2` (App Router, `cacheComponents: true`), React `19.2.4`, TypeScript `5` |
| 3D & Motion | `three`, `@react-three/fiber`, `@chibi3d/runtime`, `gsap`, `@gsap/react`, `motion`, `lenis` |
| UI & Styling | Tailwind CSS `3.4`, `tailwindcss-animate`, Radix UI primitives, `vaul`, `lucide-react`, `react-icons` |
| Content & Forms | `next-mdx-remote`, `gray-matter`, `zod`, `resend` |
| Realtime & Multiplayer | `socket.io-client` |
| Analytics & Tooling | `@next/third-parties` (Google Analytics), Umami (`src/lib/umami.ts`), ESLint `9`, pnpm |

---

## 3. Application Architecture

### 3.1 Root Shell & Providers
- **Root Layout** (`src/app/layout.tsx`):
  - Loads Google Fonts `Space_Grotesk` (`--font-sans`) and `Unbounded` (`--font-display`).
  - Configures SEO metadata, OpenGraph/Twitter cards, and `Person` JSON-LD schema from `src/data/config.ts`.
  - Wraps the app in `<Providers>` and `<SiteFrame>`.
- **Providers** (`src/components/providers.tsx`):
  - `ThemeProvider` (`next-themes`, default `dark`)
  - `MotionPreferences`
  - `Preloader` (initial loading overlay; bypassed automatically if WebGL fails)
  - `SocketContextProvider` (realtime presence, cursors, chat)
  - `GameContextProvider` (mini-game overlay & multiplayer state)
  - `TooltipProvider` & `Toaster`
- **Site Frame** (`src/components/site-frame.tsx`):
  - Renders `Header` (with `GitHubStars`), page `children`, `Footer`, and `AppOverlays`.
  - Renders routes under `/components*` bare (without header, footer, or overlays) for isolated component previews.

### 3.2 Routes
| Route | Purpose |
| --- | --- |
| `/` (`src/app/page.tsx`) | Main portfolio: `HeroSection`, `SkillsSection`, `ExperienceSection`, `ProjectsSection`, `ContactSection` wrapped in `SmoothScroll` (Lenis) and `AnimatedBackground` |
| `/blogs` (`src/app/blogs/page.tsx`) | MDX blog index (`src/content/blogs/*.mdx`) |
| `/blogs/[slug]` (`src/app/blogs/[slug]/page.tsx`) | Individual MDX blog post renderer |
| `/resume` (`src/app/resume/page.tsx`) | Embedded résumé viewer (`resume-view.tsx`) and doodle (`resume-doodle.tsx`) |
| `/api/send` (`src/app/api/send/route.ts`) | Contact form submission endpoint (Zod validation + Resend email) |
| `/api/collect` (`src/app/api/collect/route.ts`) | Analytics/event collection endpoint |
| `/llms.txt` (`src/app/llms.txt/route.ts`) | Machine-readable site summary for LLMs |
| `/robots.ts`, `/sitemap.ts` | SEO crawl and sitemap generation |

---

## 4. Core Subsystems

### 4.1 3D Keyboard & Performance Guard (`src/components/animated-background.tsx`, `src/components/keyboard/`)
- Dynamically imports `KeyboardScene` with `{ ssr: false }`.
- Probes WebGL/WebGL2 availability on mount and enforces a 20-second loading timeout via `src/lib/scene-health.ts`.
- Wraps the 3D canvas in `SceneErrorBoundary`; on failure or missing WebGL, sets scene status to `"failed"` and calls `bypassLoading()` so the portfolio remains usable.
- Uses `usePerfProfile` (`src/hooks/use-perf-profile.tsx`) to scale `maxDpr`, `particleCount`, and decorative effects (`ElasticCursor`, `EasterEggs`) based on device capability.

### 4.2 Overlays & Micro-Interactions (`src/components/app-overlays.tsx`)
- **Particles** (`src/components/Particles.tsx`): Fixed background particle field scaled by `usePerfProfile`.
- **ElasticCursor** (`src/components/ui/ElasticCursor.tsx`): Custom cursor disabled on `/resume` and low-perf profiles.
- **RadialMenu** (`src/components/radial-menu/`): Right-click radial navigation/action menu on `/`.
- **EasterEggs** (`src/components/easter-eggs.tsx`): DevTools detection (`use-devtools-open.tsx`) and hidden interactions.
- **MotionNudge** & **DomainNotice**: Contextual UI prompts.

### 4.3 Realtime Presence & Chat (`src/components/realtime/`, `src/contexts/socketio.tsx`)
- Connects via `socket.io-client` to broadcast live cursor positions (`RemoteCursors`), online user list (`online-users.tsx`), typing indicators (`use-typing.ts`), message reactions, replies, slash commands, and admin moderation controls.

### 4.4 Built-in Mini-Game (`src/components/game/`, `src/contexts/game-context.tsx`)
- Self-contained game engine under `src/components/game/engine/` (`arena.ts`, `backdrop.ts`, `characters.ts`, `fx.ts`, `game.ts`, `input.ts`, `movement.ts`, `ping.ts`, `progress-ring.ts`, `sfx.ts`, `world.ts`).
- Includes room URL sharing (`room-url.ts`), navigation guard (`navigation-guard.ts`), player profiles/avatars, ping indicator, and leaderboard.

---

## 5. Configuration & Customization

- **Portfolio Metadata & Links**: Centralized in `src/data/config.ts` (`author`, `tagline`, `email`, `site`, `social`, `githubUsername`, `githubRepo`).
- **Projects & Constants**: Defined in `src/data/projects.tsx` and `src/data/constants.ts`.
- **Security & Caching Headers**: Configured in `next.config.mjs` (`X-Frame-Options: SAMEORIGIN` to allow same-origin PDF embedding on `/resume`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, and `Cache-Control` rules for `/assets/*` and `/_next/static/*`).
