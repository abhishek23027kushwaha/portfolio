<div align="center">

# 🚀 Abhishek Kumar — 3D Developer Portfolio

**An interactive 3D developer portfolio.** Press keys on a 3D keyboard, explore projects with smooth scroll previews, view my résumé, and connect in real time.

[![GitHub stars](https://img.shields.io/github/stars/abhishek23027kushwaha/portfolio?style=flat&logo=github)](https://github.com/abhishek23027kushwaha/portfolio/stargazers)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Next.js 16](https://img.shields.io/badge/Next.js-16-black?logo=next.js)](https://nextjs.org)

![Portfolio Preview](./public/assets/projects-screenshots/portfolio/landing.png)

</div>

## ✨ Features

- **Interactive 3D Keyboard** — Programmatically generated 3D keyboard where each keycap represents a skill, revealing titles and descriptions on hover or key press.
- **Featured Projects** — Interactive project cards with hover scroll previews and multi-screenshot carousels (**Food Delivery & Live Tracking**, **PostOrbit**, **Grovli**).
- **Smooth Animations** — GSAP and Motion powered scroll, hover, and reveal animations with Lenis smooth scrolling.
- **Space Theme & Particles** — Dynamic particle background with light & dark mode support.
- **Interactive Résumé & MDX Blog** — Built-in `/resume` viewer and `/blogs` powered by MDX.
- **Contact Form** — Email delivery via Resend + Zod validation.
- **Live Multiplayer & Mini-Game** — Optional Socket.IO realtime cursors, chat, and built-in canvas mini-game.

## 🛠️ Tech Stack

| Layer | Technologies |
|---|---|
| **Framework** | Next.js 16.2.2 (App Router, Turbopack), React 19.2.4, TypeScript |
| **Styling** | Tailwind CSS, Radix UI, Lucide Icons |
| **Animation** | GSAP, Motion, Lenis |
| **3D** | Three.js, React Three Fiber, `@chibi3d/runtime` |
| **Email & Validation** | Resend, Zod |

---

## 🚀 Getting Started

### Prerequisites

- Node.js 20.9+
- pnpm (`npm install -g pnpm`) or npm

### Installation

1. **Clone the repository:**

   ```bash
   git clone https://github.com/abhishek23027kushwaha/portfolio.git
   cd portfolio
   ```

2. **Install dependencies:**

   ```bash
   pnpm install
   ```

3. **Configure environment variables:**

   Copy `.env.example` to `.env.local` and set your keys (such as `RESEND_API_KEY`).

4. **Run the development server:**

   ```bash
   pnpm dev
   ```

   Open [http://localhost:3000](http://localhost:3000) in your browser.
