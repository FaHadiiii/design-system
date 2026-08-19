# Starline Design System (Obsidian Starline)

> **A Retro-Mechanical Precision Grid System for Modern Engineering & Web Interfaces**

[![License: MIT](https://img.shields.io/badge/License-MIT-black.svg?style=flat-square)](LICENSE)
[![Status: Production](https://img.shields.io/badge/Status-Production_Ready-black.svg?style=flat-square)](#)
[![TypeScript](https://img.shields.io/badge/TypeScript-Strict-black.svg?style=flat-square)](#)

---

## Overview

**Starline** is a specialized design system built around an obsidian black canvas (`#000000`), a strict **920px precision coordinate grid**, 1px hairline guide rails, 4-point Bézier intersection star nodes (`GridStar`), and retro-mechanical dot-matrix typography.

Designed originally for high-trust engineering studios, developer platforms, and technical B2B landing pages.

```
                           920px Precision Frame
 ┼───────────────────────────────────────────────────────────────────────┼  <- GridStar Corner Nodes
 │                                                                       │
 │  ┌─── Minimalist Header ──────────────────────────────────────────┐  │
 │  └─── Hairline Divider ───────────────────────────────────────────┘  │
 │                                                                       │
 │                     HERO / CANVAS MATRIX                              │
 │                                                                       │
 ┼───────────────────────────────────────────────────────────────────────┼  <- Star Intersections
 │                        METRIC COUNTER BAR                             │
 ┼───────────────────────────────────────────────────────────────────────┼
 │                                                                       │
 │                   HAIRLINE MATRIX CELLS (3-COL)                       │
 │  ┌───────────────────┬───────────────────┬───────────────────┐        │
 │  │ 01. Systems       │ 02. Cloud Arch    │ 03. AI Engines    │        │
 │  ├───────────────────┼───────────────────┼───────────────────┤        │
 │  │ 04. Modernization │ 05. Security      │ 06. Automation    │        │
 │  └───────────────────┴───────────────────┴───────────────────┘        │
 │                                                                       │
 ┼───────────────────────────────────────────────────────────────────────┼
```

---

## Key Features

- 🌌 **Obsidian Canvas:** Pure `#000000` depth with subtle point-source glows and canvas particle grids.
- 📐 **920px Coordinate Layout:** Centered structural column flanked by continuous 1px guide rails.
- ✦ **Bézier Star Intersections (`GridStar`):** 4-point astroid star glyphs with circular backdrop occlusion masks.
- 🔲 **Hairline Matrix Cells:** Zero-gap 1px bordered grid cards for services, features, and specs.
- 👾 **Mechanical Typography:** Dot-matrix bitmap headlines (`BubbledotICG-FinePos`) with geometric sans (`Inter`) and monospace accents (`SF Mono`).
- ⚡ **Interactive Motion:** `CardSwap` physics, `FlickeringGrid` canvas, glowing button pulses, and strict `prefers-reduced-motion` compliance.

---

## Directory Structure

```
├── DESIGN_SYSTEM_SPEC.md   # Complete deep-dive specification document
├── README.md               # Quickstart & documentation
├── tokens/
│   ├── tokens.css          # CSS Custom Properties / Design Tokens
│   └── tokens.json         # Token dictionary (JSON)
├── src/
│   ├── components/
│   │   ├── GridStar.tsx        # 4-point Bézier intersection star node
│   │   ├── PanelStarRow.tsx    # Multi-column boundary star markers
│   │   ├── SectionFrame.tsx    # Hairline-bounded section container
│   │   ├── FlickeringGrid.tsx  # Dynamic canvas particle background
│   │   ├── CardSwap.tsx        # Interactive stacked card deck
│   │   └── CardSwap.css
│   ├── styles/
│   │   └── starline.css        # Full CSS framework & component classes
│   └── index.ts                # Package entry point
├── package.json
└── tsconfig.json
```

---

## Quickstart

### 1. Include Fonts in your HTML `<head>`
```html
<!-- Inter UI Font -->
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap" rel="stylesheet" />

<!-- BubbledotICG-FinePos (Dot-Matrix Display) -->
<link href="https://db.onlinewebfonts.com/c/8cb707a9b8a73f8a7403336b861c3074?family=BubbledotICG-FinePos" rel="stylesheet" />
```

### 2. Import Styles
```ts
import "./tokens/tokens.css";
import "./src/styles/starline.css";
```

### 3. Build a Section
```tsx
import { SectionFrame } from "./src/components/SectionFrame";

export function Services() {
  return (
    <SectionFrame id="services">
      <span className="section-kicker">// 01 SERVICES \\</span>
      <h2 className="section-title">High-Performance Engineering</h2>

      <div className="cells-grid c3">
        <div className="cell">
          <h3>Full-Stack Platforms</h3>
          <p>Next.js, React, Node.js, and TypeScript architectures.</p>
        </div>
        <div className="cell">
          <h3>Cloud & DevOps</h3>
          <p>Automated CI/CD pipelines, Docker, Kubernetes, and Cloudflare.</p>
        </div>
        <div className="cell">
          <h3>AI Automation</h3>
          <p>LLM integrations, agentic workflows, and semantic search.</p>
        </div>
      </div>
    </SectionFrame>
  );
}
```

---

## Documentation

For full architectural blueprints, CSS variable tokens, SVG geometry equations, and component guides, see [DESIGN_SYSTEM_SPEC.md](DESIGN_SYSTEM_SPEC.md).

---

## License
MIT License © 2026 Diayo Solutions / FaHadiiii.
