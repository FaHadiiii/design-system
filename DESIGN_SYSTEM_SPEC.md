# Starline Design System (Obsidian Starline)
> **A Retro-Mechanical Precision Grid System for Modern Engineering & Web Interfaces**  
> *Version:* `1.0.0` • *Author:* Diayo Solutions • *Status:* Production Ready

---

## 1. Design Philosophy & Aesthetic Core

**Starline** (also referred to as *Obsidian Starline*) is an industrial, retro-mechanical design system crafted for developer tools, engineering studios, high-trust B2B platforms, and technical landing pages.

### Core Principles
1. **Absolute Monolith (Obsidian Canvas):**  
   The canvas is pitch black (`#000000`), not dark grey or navy. Depth is achieved not through fuzzy shadows or colored fills, but through hairline coordinates, subtle particle textures, and glowing point-source lights.
2. **Hairline Coordinate Geometry:**  
   Every section lives within a strict **920px precision column** flanked by 1px subtle guide lines (`rgba(255, 255, 255, 0.1)`). Horizontal section boundaries intersect these guide rails at mathematically exact points.
3. **Star Intersection Nodes (`GridStar`):**  
   Whenever a horizontal hairline meets a vertical guide rail or column divider, it is punctuated with a distinctive 4-point Bézier curved star glyph backed by a circular occluder mask.
4. **Mechanical Dot-Matrix & Technical Typography:**  
   Hero display headlines utilize dot-matrix bitmap letterforms (`BubbledotICG-FinePos` / `Geist Pixel Circle`) paired with ultra-clean modern geometric body text (`Inter`) and monospace code accents (`SF Mono`).
5. **Tactile Micro-Interactions:**  
   Interactive elements feature subtle glowing radial field effects, card stack cycling physics (`CardSwap`), and dynamic canvas coordinate grids (`FlickeringGrid`), while strictly honoring `prefers-reduced-motion`.

---

## 2. Design Tokens & Theme Variables

### 2.1 CSS Custom Properties
```css
:root {
  /* Surface & Base */
  --bg: #000000;
  --bg-subtle: #080808;
  --surface-card: #0d0d0e;
  --surface-hover: #141416;

  /* Typography */
  --text: #ffffff;
  --text-muted: #8e8e8e;
  --text-sub: #d0d0d0;
  --text-dim: #52525b;

  /* Hairlines & Borders */
  --border-line: rgba(255, 255, 255, 0.1);
  --border-card: rgba(255, 255, 255, 0.14);
  --border-glow: rgba(255, 255, 255, 0.35);

  /* Stars & Masks */
  --star-color: #ffffff;
  --star-mask: #000000;
  --star-size: 10.5px;

  /* Terminal & Code Accents */
  --term-user: #7ee787;  /* Emerald */
  --term-sym: #e76c43;   /* Amber / Tangerine */
  --term-cmd: #ffffff;
  --term-out: #8e8e8e;
  --term-blue: #58a6ff;

  /* Badges & Trust Pills */
  --trust-bg: #28282a;
  --trust-border: rgba(255, 255, 255, 0.4);
  --trust-text: #c4c2c3;

  /* Typography Stacks */
  --font-sans: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  --font-display: "BubbledotICG-FinePos", "Geist Pixel Circle", monospace;
  --font-mono: "SF Mono", ui-monospace, "Menlo", "Consolas", monospace;

  /* Layout Widths */
  --content-max-width: 920px;
}
```

### 2.2 Tailwind CSS Configuration
```javascript
// tailwind.config.js
module.exports = {
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        bg: 'var(--bg)',
        surface: 'var(--surface-card)',
        text: 'var(--text)',
        muted: 'var(--text-muted)',
        border: 'var(--border-line)',
      },
      fontFamily: {
        sans: ['var(--font-sans)'],
        display: ['var(--font-display)'],
        mono: ['var(--font-mono)'],
      },
      maxWidth: {
        grid: '920px',
      },
    },
  },
};
```

---

## 3. Typography Hierarchy

| Role | Font Family | Size (Fluid Clamp) | Weight | Tracking / Leading | Usage |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Hero Display** | `--font-display` | `clamp(28px, 6.2vw, 80px)` | 400 | `-0.04em` / `1.12` | Main above-fold statement (uppercase or title case) |
| **Section Title** | `--font-display` | `clamp(26px, 4.5vw, 48px)` | 400 | `-0.03em` / `1.1` | Section primary headlines |
| **Section Kicker**| `--font-display` | `clamp(14px, 1.6vw, 18px)` | 400 | `+0.02em` / `1.2` | Small category kicker (`// 01 SERVICES \\`) |
| **Hero Subhead** | `--font-sans` | `clamp(15.5px, 1.7vw, 18.5px)` | 400 | `normal` / `1.55` | Hero narrative copy (`#d0d0d0` with 0.8 opacity) |
| **Body Standard** | `--font-sans` | `15px` | 400 | `normal` / `1.6` | Paragraphs, documentation copy, card descriptions |
| **Stat Numbers** | `--font-sans` | `clamp(18px, 2.2vw, 26px)` | 400 | `-0.025em` / `1.2` | Numeric counts (`font-variant-numeric: tabular-nums`) |
| **Stat Icon/Glyph**| `--font-display` | `clamp(22px, 3vw, 33px)` | 400 | `normal` / `1.0` | Retro decorative glyphs (`*`, `+`, `//`) |
| **Button / CTA** | `--font-sans` | `clamp(13.5px, 1.5vw, 14.5px)`| 600 | `-0.01em` / `1.0` | Primary interactive buttons |
| **Pill / Badges** | `--font-sans` | `clamp(12px, 1.4vw, 13.5px)` | 500 | `normal` / `1.0` | Trust pills, category tags |

---

## 4. The Grid & Spatial Architecture

The signature architectural foundation of Starline is the **920px Centered Column System**.

```
                           920px Centered Column
 ┼───────────────────────────────────────────────────────────────────────┼  <- GridStar Top Corners
 │                                                                       │
 │  ┌─── Site Header ────────────────────────────────────────────────┐  │
 │  └─── Hairline Divider ───────────────────────────────────────────┘  │
 │                                                                       │
 │                     HERO / CANVAS REGION                              │
 │                                                                       │
 ┼───────────────────────────────────────────────────────────────────────┼  <- GridStar Section Split
 │                        STATS BAR & METRICS                            │
 ┼───────────────────────────────────────────────────────────────────────┼
 │                                                                       │
 │                   SECTION: SERVICES MATRIX (3-col)                    │
 │  ┌───────────────────┬───────────────────┬───────────────────┐        │
 │  │ 01. Full-Stack    │ 02. Cloud Arch    │ 03. AI Systems    │        │
 │  ├───────────────────┼───────────────────┼───────────────────┤        │
 │  │ 04. Legacy Mod    │ 05. Security      │ 06. Devops Ops    │        │
 │  └───────────────────┴───────────────────┴───────────────────┘        │
 │                                                                       │
 ┼───────────────────────────────────────────────────────────────────────┼
 │                            FOOTER                                     │
 ┼───────────────────────────────────────────────────────────────────────┼
```

### 4.1 Grid Boundary Rules
- **Side Guide Rails:** Continuous `1px` vertical lines (`rgba(255, 255, 255, 0.1)`) pinned to `left: 0` and `right: 0` of the 920px wrapper.
- **Section Dividers:** Horizontal `1px` hairlines on `top: 0` of every `.grid-section`.
- **Intersection Stars:** A `<GridStar />` is anchored precisely at `(0, 0)` and `(100%, 0)` of every horizontal section divider, centered via CSS `transform: translate(-50%, -50%)`.

### 4.2 Mathematical Star Intersection (`GridStar`)
The Starline star is a **4-point Bézier astroid** with an integrated circular mask to seamlessly occlude the 1px grid line underneath.

#### SVG Geometry Specification
- **ViewBox:** `0 0 24 24`
- **Default Render Size:** `10.5px` (width & height)
- **Mask Circle:** Center `(12, 12)`, Radius `r = 9.5`, Fill `var(--star-mask, #000000)`
- **Astroid Path Data:**
  ```svg
  <path d="M12 0 C13 7 17 11 24 12 C17 13 13 17 12 24 C11 17 7 13 0 12 C7 11 11 7 12 0 Z" fill="var(--star-color, #ffffff)" />
  ```

#### Component Implementation (React / TypeScript)
```tsx
import type { CSSProperties } from "react";

export interface GridStarProps {
  className?: string;
  style?: CSSProperties;
  size?: number;
  masked?: boolean;
}

export function GridStar({
  className = "",
  style,
  size = 10.5,
  masked = true,
}: GridStarProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={`grid-star ${className}`.trim()}
      style={{
        width: size,
        height: size,
        overflow: "visible",
        ...style,
      }}
    >
      {masked && (
        <circle cx="12" cy="12" r="9.5" fill="var(--star-mask, #000000)" />
      )}
      <path
        d="M12 0 C13 7 17 11 24 12 C17 13 13 17 12 24 C11 17 7 13 0 12 C7 11 11 7 12 0 Z"
        fill="var(--star-color, #ffffff)"
      />
    </svg>
  );
}
```

### 4.3 Multi-Column Panel Star Row (`PanelStarRow`)
When a section panel divides into multiple columns (e.g. 3 pricing tiers or 3 service columns), stars are placed across the top boundary at exact column fractional intervals:

```tsx
import type { CSSProperties } from "react";
import { GridStar } from "./GridStar";

export interface PanelStarRowProps {
  cols?: number;
  className?: string;
  style?: CSSProperties;
}

export function PanelStarRow({ cols = 3, className, style }: PanelStarRowProps) {
  return (
    <div
      className={`panel-star-row ${className || ""}`.trim()}
      aria-hidden="true"
      style={style}
    >
      {Array.from({ length: cols + 1 }).map((_, i) => (
        <GridStar
          key={i}
          className="star-pos"
          style={{ left: `${(i / cols) * 100}%`, top: 0 }}
        />
      ))}
    </div>
  );
}
```

---

## 5. Component Library & Key Patterns

### 5.1 Section Frame (`SectionFrame`)
The standard wrapper for all content sections below the fold.

```tsx
import type { ReactNode } from "react";
import { GridStar } from "./GridStar";

export function SectionFrame({
  id,
  className = "",
  children,
}: {
  id?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className={`grid-section ${className}`.trim()}>
      <div className="grid-h-line top" />
      <GridStar className="corner tl" />
      <GridStar className="corner tr" />
      <div className="section-panel">{children}</div>
    </section>
  );
}
```

```css
.grid-section {
  position: relative;
}

.grid-h-line {
  position: absolute;
  left: 0;
  right: 0;
  height: 1px;
  background: var(--border-line);
  pointer-events: none;
}
.grid-h-line.top { top: 0; }
.grid-h-line.bottom { bottom: 0; }

.grid-section .corner {
  position: absolute;
  pointer-events: none;
  z-index: 4;
}
.grid-section .corner.tl { left: 0; top: 0; transform: translate(-50%, -50%); }
.grid-section .corner.tr { right: 0; top: 0; transform: translate(50%, -50%); }

.section-panel {
  position: relative;
  padding: clamp(64px, 10vh, 96px) clamp(14px, 3vw, 32px);
}
```

---

### 5.2 Hairline Matrix Cells (`.cells-grid`)
Used for services, features, and security guarantees. Creates crisp, continuous 1px dividing lines between cards without multi-pixel overlaps.

```html
<div class="cells-grid c3">
  <div class="cell">
    <div class="cell-icon"><i class="fa-solid fa-code"></i></div>
    <h3>Full-Stack Systems</h3>
    <p>React, Next.js, Node.js, and TypeScript architectures built for speed.</p>
    <div class="cell-tags">
      <span class="cell-tag">React</span>
      <span class="cell-tag">Node</span>
    </div>
  </div>
  <!-- Additional cells -->
</div>
```

```css
.cells-grid {
  display: grid;
  margin-top: 36px;
  border-right: 1px solid var(--border-card);
  border-bottom: 1px solid var(--border-card);
}

.cells-grid.c3 { grid-template-columns: repeat(3, 1fr); }
.cells-grid.c2 { grid-template-columns: repeat(2, 1fr); }

.cells-grid .cell {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  border-top: 1px solid var(--border-card);
  border-left: 1px solid var(--border-card);
  padding: 24px;
  background: transparent;
  transition: background 0.25s ease;
}

.cells-grid .cell:hover {
  background: var(--surface-hover);
}

@media (max-width: 768px) {
  .cells-grid.c3,
  .cells-grid.c2 {
    grid-template-columns: 1fr;
  }
}
```

---

### 5.3 Primary Glowing Button (`.cta-btn`)
Stark white pill with multi-layered diffuse glow and subtle hover lift.

```css
.cta-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: #ffffff;
  color: #000000;
  font-family: var(--font-sans);
  font-weight: 600;
  font-size: clamp(13.5px, 1.5vw, 14.5px);
  padding: clamp(11px, 1.6vh, 13px) clamp(22px, 3vw, 28px);
  border-radius: 999px;
  box-shadow:
    0 0 0 1px rgba(255, 255, 255, 0.15),
    0 0 22px rgba(255, 255, 255, 0.32),
    0 0 44px rgba(255, 255, 255, 0.12);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  cursor: pointer;
}

.cta-btn:hover {
  transform: translateY(-2px) scale(1.02);
  box-shadow:
    0 0 0 1px rgba(255, 255, 255, 0.25),
    0 0 28px rgba(255, 255, 255, 0.45),
    0 0 60px rgba(255, 255, 255, 0.2);
}
```

---

### 5.4 Trust Pill Badge (`.trust-row`)
Minimalist tech-stack / avatar badge with translucent border.

```html
<div class="trust-row">
  <div class="avatar a1"><div class="avatar-inner"><i class="fa-brands fa-react"></i></div></div>
  <div class="avatar a2"><div class="avatar-inner"><i class="fa-brands fa-js"></i></div></div>
  <div class="avatar a3"><div class="avatar-inner"><i class="fa-brands fa-node-js"></i></div></div>
  <div class="trust-pill">React · TypeScript · Node · Cloud</div>
</div>
```

```css
.trust-row {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  background: var(--trust-bg);
  border: 1px solid var(--trust-border);
  border-radius: 999px;
  padding: 4px 14px 4px 6px;
}

.avatar {
  width: 22px;
  height: 22px;
  border-radius: 50%;
  background: #18181b;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 11px;
  color: #fff;
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.trust-pill {
  font-size: 13px;
  color: var(--trust-text);
  font-weight: 500;
}
```

---

### 5.5 Flickering Grid Canvas (`FlickeringGrid`)
High-performance dynamic 2D canvas drawing subtle flickering matrix squares behind hero content, fading out toward the top.

```tsx
import { useEffect, useRef } from "react";

export interface FlickeringGridProps {
  squareSize?: number;
  gridGap?: number;
  flickerChance?: number;
  color?: string;
  maxOpacity?: number;
}

export function FlickeringGrid({
  squareSize = 3,
  gridGap = 2,
  flickerChance = 0.3,
  color = "rgb(255, 255, 255)",
  maxOpacity = 0.15,
}: FlickeringGridProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const cols = Math.floor(width / (squareSize + gridGap));
    const rows = Math.floor(height / (squareSize + gridGap));
    const opacities = new Float32Array(cols * rows);

    for (let i = 0; i < opacities.length; i++) {
      opacities[i] = Math.random() * maxOpacity;
    }

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const idx = r * cols + c;
          if (Math.random() < flickerChance) {
            opacities[idx] = Math.random() * maxOpacity;
          }
          ctx.fillStyle = color;
          ctx.globalAlpha = opacities[idx];
          ctx.fillRect(
            c * (squareSize + gridGap),
            r * (squareSize + gridGap),
            squareSize,
            squareSize
          );
        }
      }
      animationFrameId = requestAnimationFrame(render);
    };

    render();

    const handleResize = () => {
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };
    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
    };
  }, [squareSize, gridGap, flickerChance, color, maxOpacity]);

  return <canvas ref={canvasRef} className="bg-grid" style={{ width: "100%", height: "100%" }} />;
}
```

---

## 6. Motion & Animation Guidelines

All animations in Starline are purposeful, crisp, and mechanical.

### 6.1 Standard Keyframes
```css
@keyframes headlineFade {
  0% {
    opacity: 0;
    transform: translateY(12px);
  }
  100% {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes slideDown {
  0% {
    opacity: 0;
    transform: translateY(-16px);
  }
  100% {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes ctaPulse {
  0%, 100% {
    box-shadow:
      0 0 0 1px rgba(255, 255, 255, 0.15),
      0 0 22px rgba(255, 255, 255, 0.32),
      0 0 44px rgba(255, 255, 255, 0.12);
  }
  50% {
    box-shadow:
      0 0 0 1px rgba(255, 255, 255, 0.3),
      0 0 32px rgba(255, 255, 255, 0.5),
      0 0 64px rgba(255, 255, 255, 0.22);
  }
}
```

### 6.2 Strict Accessibility & Reduced Motion
```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

---

## 7. Hard Constraints & Implementation Rules

When building or extending a project using Starline:

1. **No Scroll Event Listeners for Animations:**  
   Never attach `window.addEventListener('scroll')`. Always trigger element entries using `IntersectionObserver` or CSS keyframe reveals.
2. **No `overflow-hidden` on Star Containers:**  
   Parent containers holding `<GridStar />` or `<PanelStarRow />` must not use `overflow: hidden`, or the outer lobes of the 10.5px corner stars will be clipped at section boundaries.
3. **No Grid `gap` on Hairline Matrix Cells:**  
   Matrix cells (`.cells-grid`) must use `gap: 0` and individual 1px borders to maintain exact 1px continuous hairline intersections.
4. **No Inline Hex Colors in Components:**  
   All colors must resolve through CSS variables (`var(--bg)`, `var(--text)`, `var(--border-line)`) or Tailwind theme tokens.
5. **No `dangerouslySetInnerHTML` or `innerHTML`:**  
   All content must render safely via native JSX children or text nodes.

---

## 8. Quick Start for New Projects

### Step 1: Install Fonts in `<head>`
```html
<!-- Inter -->
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap" rel="stylesheet" />

<!-- BubbledotICG-FinePos -->
<link href="https://db.onlinewebfonts.com/c/8cb707a9b8a73f8a7403336b861c3074?family=BubbledotICG-FinePos" rel="stylesheet" />
```

### Step 2: Import Tokens & Setup 920px Shell
```jsx
import { GridStar } from "./components/ui/GridStar";
import { SectionFrame } from "./components/ui/SectionFrame";

export default function App() {
  return (
    <div className="page">
      {/* 920px Coordinate Container */}
      <div className="content-frame">
        <div className="content-side-line left" />
        <div className="content-side-line right" />

        {/* Section 1 */}
        <SectionFrame id="services">
          <span className="section-kicker">// 01 SERVICES \\</span>
          <h2 className="section-title">What We Build</h2>
        </SectionFrame>
      </div>
    </div>
  );
}
```
