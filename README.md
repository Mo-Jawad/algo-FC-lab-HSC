# Algorithm & Flowchart Lab (অ্যালগরিদম ও ফ্লোচার্ট ল্যাব)

> *"মুখস্থ নয়, যুক্তিতে বুঝুন"* — **Don't memorize, understand through logic.**

**Version:** `1.2.0` · **Builder:** Md Jaoyad · **Stack:** React 19 · TypeScript · Tailwind CSS v4 · Vite 8

An interactive, Bangla-first educational web application designed to help HSC ICT and introductory computer science students master **algorithms, flowcharts, dry-run tracing, and C programming** line by line. It features synchronized step-by-step visualization, a dedicated `/c-program` study route with syntax highlighting and line-by-line Bangla explanations, a high-contrast dual theme (Light & Dark Mode), and mobile-first ergonomics.

---

## Table of Contents

- [Key Features](#key-features)
- [Routes & Navigation](#routes--navigation)
- [Included Problems & Learning Coverage](#included-problems--learning-coverage)
- [How It Works (Architecture & Data Flow)](#how-it-works-architecture--data-flow)
- [Project File Structure](#project-file-structure)
- [File-by-File Breakdown](#file-by-file-breakdown)
- [Tech Stack](#tech-stack)
- [Key Benefits](#key-benefits)
- [How This App Helps Students](#how-this-app-helps-students)
- [Getting Started](#getting-started)
- [Customization Guide](#customization-guide)
- [Changelog](#changelog)

---

## Key Features

- **Synchronized Step-by-Step Lab (`/`)**: Play, pause, step forward, or reset execution while keeping **Algorithm Steps**, **Dry-Run Trace Table**, **Live Status Banner**, **Visual Insight**, and **Interactive SVG Flowchart** perfectly in sync.
- **Side-by-Side C Program Study Route (`/c-program`)**:
  - Exact PDF-aligned C programs for all **7 problems** with deterministic, high-contrast syntax highlighting (`src/utils/cSyntaxHighlighter.tsx`).
  - Active-line Bangla explanation card displayed beside the code panel with line category, progress indicator, syntax preview, detailed explanation, and optional exam tips.
  - Navigate via clickable lines, visible **Previous / Next** buttons, keyboard shortcuts (**`←`** up/previous, **`→`** down/next; ignored while typing in inputs), or the sticky mobile stepping bar.
  - One-click **Copy Code** button with clipboard fallback and visual confirmation (`কপি হয়েছে`).
  - Tested **Sample Input & Output** cards for every problem (including edge cases and invalid-input validation).
- **High-Contrast Light & Dark Mode**: Semantic CSS custom properties + Tailwind CSS v4 `@custom-variant dark`. Includes flash-prevention script on load, `prefers-color-scheme` fallback, and `localStorage` persistence—adapting every surface, SVG flowchart node, arrow marker, and C syntax token.
- **Dynamic Visual Insights**: Problem-specific live diagrams (divisibility gates, comparative bars, progress milestones, multiplication chains, Gauss staircase, odd-square tiles, and Euclidean remainder chains) that update instantly with input changes.
- **Readable Bangla Typography**: **Anek Bangla** for UI, tables, controls, and flowchart labels; **Noto Serif Bengali** for headings; **JetBrains Mono** for C code, formulas, and tabular numerals.
- **Distraction-Free Scrolling & Mobile-First UX**:
  - Width-responsive fluid typography (`clamp()`) tuned from `320px` phones to widescreen desktops.
  - Hidden scrollbars on both the main page and C code containers (`.no-scrollbar`) across Chrome, Safari, Edge, and Firefox while preserving full scrolling.
  - On mobile (`< 1024px`), tapping **Previous / Next** on `/c-program` highlights the target line **without** auto-scrolling. On desktop (`>= 1024px`), container-only scrolling keeps the active line visible without jumping the outer page.
  - Container-only trace table scrolling on `/`, scroll-snap problem tabs with fade hint, sticky bottom controls respecting safe-area insets, and `inputMode="numeric"` inputs (`16px` mobile text to prevent iOS zoom).
- **Accessibility & Self-Check Quizzes**: Keyboard-navigable flowchart nodes, visible focus rings, dual-coded states (`হ্যাঁ ✓` / `না ✕`), `prefers-reduced-motion` support, and one targeted MCQ with explanation per problem.

---

## Routes & Navigation

Routing is implemented with the native browser **History API** (`pushState`, `replaceState`, `popstate`) and query-string state—requiring zero external router dependencies.

| Route | Purpose | URL State | Key Behavior |
|---|---|---|---|
| `/` | Interactive Algorithm & Flowchart Lab | `/?problem=<key>` | Shows flowchart symbol legend, Visual Insight, Input Controls, Algorithm Steps, Dry-Run Trace Table, SVG Flowchart, Explanations, Mini Quiz, and mobile playback bar. |
| `/c-program` | Side-by-Side C Code & Bangla Line Guide | `/c-program?problem=<key>` | Hides flowchart symbol legend, pauses any active lab playback, renders high-contrast C program beside the active line explanation card, Sample I/O cards, and mobile line-stepping bar. |

Switching between routes is done directly from the action button inside each **Problem Banner** (**`C প্রোগ্রাম দেখুন`** on `/` and **`ফ্লোচার্টে ফিরে যান`** on `/c-program`), preserving the currently selected problem across navigation, reloads, and browser Back/Forward actions.

---

## Included Problems & Learning Coverage

| # | Problem | Core Concept | Flowchart Lab Controls | Visual Insight Card | C File (`/c-program`) |
|---|---|---|---|---|---|
| 01 | **Leap Year (অধিবর্ষ)** | Nested conditionals (`% 400`, `% 100`, `% 4`) | Year input (`1–9999`) | 3-gate divisibility checker + verdict | `leap_year.c` |
| 02 | **Largest / Smallest of 3** | Branching comparisons (`>` / `<` & `L`/`S` choice in C) | Inputs `A`, `B`, `C` + **Largest / Smallest** toggle | Proportional horizontal comparison bars | `minmax_three.c` |
| 03 | **Print 1 to 200** | Counter-controlled looping | Max limit (`1–200`) + **Show All 1–200** toggle | Range progress bar & milestone scale | `print_1_to_200.c` |
| 04 | **Factorial (`N!`)** | Accumulator multiplication & `0! = 1` base case | Integer `N` (`0–12`) | Expanded factor multiplication chain | `factorial.c` |
| 05 | **Sum `1 + 2 + … + N`** | Accumulator addition & Gauss formula | Integer `N` (`1–50`) | Staircase bar diagram + `N(N+1)/2` check | `sum_1_to_n.c` |
| 06 | **Odd-Square Series** | Strided loop (`i += 2`) & squared terms (`i * i`) | Odd base limit `N` (`1–15`) | Scaled square tile blocks showing area sum | `odd_square_series.c` |
| 07 | **GCD & LCM (গ.সা.গু ও ল.সা.গু)** | Euclidean remainder loop (`while (b != 0)`) & `(x*y)/gcd` | Two positive integers `A`, `B` (default `18`, `12`) | Live remainder chain + GCD/divisors & LCM cards | `gcd_lcm.c` |

---

## How It Works (Architecture & Data Flow)

The app uses a clean, unidirectional **client-side data flow** with zero backend dependency required to run:

1. **URL & Route Synchronization (`src/App.tsx`)**: On load and `popstate`, `parseInitialLocation()` reads `pathname` (`/` vs. `/c-program`) and validates `?problem=<key>` against `PROBLEM_ORDER`. Route switches call `history.pushState`; problem tab changes call `history.replaceState`.
2. **Flowchart Lab Execution Pipeline (`/`)**:
   - `getResolvedProblem()` resolves problem metadata, Bangla steps, explanations, analogy, edge cases, and quiz (dynamically swapping `>` / `<` for Problem 2).
   - `buildTrace()` deterministically simulates the algorithm and produces `TraceRow[]` objects (`stepId`, `edge`, `branch`, `cells`, `note`).
   - `computeSummaryResult()` calculates the live output summary.
   - A single `stepIndex` state synchronizes `InputControls`, `AlgorithmSteps`, `TraceTable`, `FlowchartCanvas`, `VisualInsight`, and `MobilePlaybackBar`.
3. **C Program Study Pipeline (`/c-program`)**:
   - `C_PROGRAMS[problemKey]` provides the exact C source lines, line-by-line Bangla explanations, categories, tips, and sample I/O examples.
   - `highlightCLine()` tokenizes each line into themed syntax spans (preprocessor, keyword, type, function, string, format/escape specifier, number, operator, punctuation).
   - A single `activeLineIndex` state highlights the active code line and updates the side-by-side Bangla explanation card. Clicking any line, pressing `←`/`→`, or tapping the stepping buttons updates it without scrolling the page (and without auto-scrolling at all on `< 1024px`).
4. **Global Dual-Theme Pipeline**: `useTheme()` toggles `.dark` on `<html>`, updates `color-scheme`, and persists the preference in `localStorage`.

---

## Project File Structure

```text
/
├── index.html                        # HTML entry, Google Fonts, SEO metadata, flash-free theme script
├── metadata.json                     # App name and description metadata
├── package.json                      # Dependencies, version (1.2.0), and npm scripts
├── tsconfig.json                     # TypeScript compiler configuration
├── vite.config.ts                    # Vite + React + Tailwind v4 configuration
├── README.md                         # Project documentation & changelog (this file)
└── src/
    ├── main.tsx                      # React root mount entry point
    ├── index.css                     # Tailwind v4 tokens, syntax themes, fluid type, scrollbar rules
    ├── App.tsx                       # History API router, root state controller & layout shell
    ├── types/
    │   └── lab.ts                    # Shared TypeScript types for lab & /c-program route
    ├── data/
    │   ├── problems.ts               # 7 problem definitions, Bangla content, defaults, toBn() helper
    │   └── cPrograms.ts              # 7 exact PDF C programs, line-by-line Bangla guides & sample I/O
    ├── utils/
    │   ├── traceBuilder.ts           # Deterministic execution trace engine & result calculator
    │   └── cSyntaxHighlighter.tsx    # Deterministic high-contrast C syntax tokenizer
    ├── hooks/
    │   └── useTheme.ts               # Light/Dark mode hook with localStorage persistence
    └── components/
        ├── Header.tsx                # Emblem, title, credit, theme toggle, conditional legend, tabs
        ├── ProblemBanner.tsx         # Problem badge, title, summary, minmax toggle & route switch CTA
        ├── VisualInsight.tsx         # Dynamic problem-specific visual diagram card (all 7 problems)
        ├── InputControls.tsx         # Adaptive 1/2/3-col inputs, playback controls, progress, status note
        ├── AlgorithmSteps.tsx        # Clickable Bangla algorithm steps list
        ├── TraceTable.tsx            # Dry-run trace table with container-only scroll & row jump
        ├── FlowchartCanvas.tsx       # Interactive theme-aware SVG flowchart with zoom & arrowheads
        ├── ExplanationSection.tsx    # Step breakdown, collapsible analogy, and edge-case notes
        ├── MiniQuiz.tsx              # Self-check MCQ card with icon + text feedback
        ├── MobilePlaybackBar.tsx     # Sticky bottom playback strip for / on mobile/tablet viewports
        ├── CProgramView.tsx          # Side-by-side C code viewer, explanation card, samples & mobile bar
        └── Footer.tsx                # Attribution footer with mobile safe-area clearance
```

---

## File-by-File Breakdown

### Root & Configuration Files

| File | Responsibility | How It Works |
|---|---|---|
| `index.html` | Document entry point | Loads `Anek Bangla`, `Noto Serif Bengali`, and `JetBrains Mono`, sets `<html lang="bn">`, configures metadata, and runs an inline pre-paint script to apply `.dark` without theme flash. |
| `src/index.css` | Design system & tokens | Declares `@import "tailwindcss";` and `@custom-variant dark`. Defines `:root` and `.dark` tokens for UI surfaces, flowchart SVGs, and C syntax highlighting (`--code-*`, `--syn-*`). Adds `.fluid-*` `clamp()` scales, `.no-scrollbar`, hidden `html`/`body` scrollbars, and SVG dash animations. |
| `src/main.tsx` | Application bootstrap | Mounts `<App />` into `#root` and imports `src/index.css`. |
| `package.json` | Manifest & scripts | Tracks version `1.2.0`, React 19, Vite 8, Tailwind CSS v4, TypeScript, and `lucide-react` with `dev`, `build`, `preview`, `clean`, and `lint` scripts. |

### Core Logic, State & Data Modules

| File | Responsibility | How It Works |
|---|---|---|
| `src/types/lab.ts` | Shared contracts | Defines `ProblemKey` (7 keys), `InputFieldId` (10 fields including `gcdA`/`gcdB`), `RouteMode` (`'lab' \| 'c-program'`), `CLineCategory`, `CProgramLine`, `CSampleIO`, `CProgramConfig`, `TraceRow`, and quiz/problem interfaces. |
| `src/data/problems.ts` | Lab content & defaults | Stores all 7 problems' metadata, Bangla steps, elaborated explanations, analogies, edge cases, quizzes, `DEFAULT_INPUTS` (`gcdA: 18`, `gcdB: 12`), `toBn()` numeral converter, and `getResolvedProblem()`. |
| `src/data/cPrograms.ts` | C code & Bangla guides | Contains `C_PROGRAMS: Record<ProblemKey, CProgramConfig>` with all 7 exact C programs (`leap_year.c` through `gcd_lcm.c`), line-by-line Bangla titles/explanations/tips, and sample input/output cards. |
| `src/utils/traceBuilder.ts` | Dry-run simulation engine | Implements `buildTrace()` (including Euclidean GCD/LCM iteration, invalid `<= 0` guard, and 1–200 sampling) and `computeSummaryResult()`. |
| `src/utils/cSyntaxHighlighter.tsx` | C syntax tokenizer | `highlightCLine(line)` deterministically highlights preprocessor directives, headers, control/type keywords, std functions, strings, format/escape specifiers (`%d`, `%lld`, `%c`, `\n`), numbers, operators, and punctuation using semantic CSS variables. |
| `src/hooks/useTheme.ts` | Theme state hook | Reads/writes theme preference in `localStorage` (falling back to OS preference), toggles `.dark` on `document.documentElement`, and syncs `color-scheme`. |
| `src/App.tsx` | Root router & orchestrator | Manages History API routing (`/` ↔ `/c-program` + `?problem=<key>`), pauses playback on navigation, wires all 7 problems into both views, and renders the appropriate mobile sticky bar per route. |

### UI Components (`src/components/`)

| Component | Responsibility | How It Works |
|---|---|---|
| `Header.tsx` | Top navigation bar | Renders the geometric SVG emblem, Bangla title, `Developed by Md Jaoyad` credit, responsive theme toggle, optional flowchart symbol legend (`showLegend` hidden on `/c-program`), and scroll-snap problem tabs. |
| `ProblemBanner.tsx` | Problem header & route CTA | Displays problem badge, title, summary, Problem 2 **Largest / Smallest** toggle (on `/`), and the **`C প্রোগ্রাম দেখুন`** / **`ফ্লোচার্টে ফিরে যান`** route switcher button. |
| `VisualInsight.tsx` | Live concept diagram | Renders problem-specific visuals across all 7 problems, including the new `GcdLcmVisual` Euclidean remainder chain, common divisors, and GCD/LCM formula cards. |
| `InputControls.tsx` | Parameter & playback deck | Automatically adapts between 1-col, 2-col (`max-w-md` for GCD/LCM), and 3-col numeric input grids; houses Play/Pause, Next, Reset, progress bar, and live state note. |
| `AlgorithmSteps.tsx` | Interactive step list | Lists all Bangla algorithm steps; clicking any step jumps directly to its first occurrence in the trace. |
| `TraceTable.tsx` | Dry-run trace table | Displays tabular step variables with `tabular-nums` alignment, clickable rows, **Show All 1–200** toggle on Problem 3, and container-only scroll management. |
| `FlowchartCanvas.tsx` | Interactive SVG flowchart | Renders all 7 vector flowcharts on a blueprint dot-grid canvas with directional arrowheads, zoom (`85%–160%`), active glow, visited tint, animated active edges, and keyboard-accessible shapes. |
| `ExplanationSection.tsx` | Concept deep-dive | Pairs structured explanations with collapsible `<details>` cards for analogies and edge cases. |
| `MiniQuiz.tsx` | Active-recall MCQ | Presents one targeted question per problem with dual-coded icon + color feedback and rationale. |
| `MobilePlaybackBar.tsx` | Lab mobile footer bar | Fixed bottom bar below `lg` on `/` with Play/Pause, Next, step counter, and Reset. |
| `CProgramView.tsx` | Side-by-side C study view | Pairs the scrollable, hidden-scrollbar syntax-highlighted code box (`lg:col-span-7`) with the sticky active-line Bangla explanation card (`lg:col-span-5`), copy button, `←`/`→` keyboard shortcuts, sample I/O grid, and mobile stepping bar. Skips auto-scrolling on mobile (`< 1024px`) and uses `relative` container offset math on desktop. |
| `Footer.tsx` | Attribution bar | Theme-aware footer with safe-area padding so sticky mobile bars never cover content. |

---

## Tech Stack

| Layer | Technology | Purpose |
|---|---|---|
| **UI Library** | React 19 | Modular, hook-driven interactive interface |
| **Language** | TypeScript | Strict contracts across problems, traces, C guides, and components |
| **Styling** | Tailwind CSS v4 | Utility layout + `@custom-variant dark` semantic dual-theme tokens |
| **Routing** | Native History API | Zero-dependency `/` ↔ `/c-program` routing with `?problem=` query sync |
| **Icons** | `lucide-react` | Functional UI icons for theme, navigation, copy, playback, zoom, and quiz |
| **Diagrams** | Native Inline SVG | Crisp, scalable, theme-aware flowcharts and arrow markers |
| **Fonts** | Anek Bangla, Noto Serif Bengali, JetBrains Mono | Readable Bangla UI, display headings, and tabular code/numerals |
| **Build Tool** | Vite 8 | Fast local dev server and optimized production build |

---

## Key Benefits

1. **Unified Theory-to-Code Workflow**: Students move seamlessly from understanding an algorithm and tracing its flowchart on `/` to inspecting its exact C implementation line by line on `/c-program` for the same problem.
2. **Zero Setup & Zero Dependencies Bloat**: Runs entirely client-side with native History API routing, native inline SVG diagrams, and a custom lightweight C syntax highlighter.
3. **High-Contrast Dual Theme**: Engineered `:root` and `.dark` semantic tokens keep text, flowchart connectors, decision diamonds, and C syntax tokens crisp in both bright classrooms and late-night sessions.
4. **Distraction-Free Reading & Ergonomics**: Hidden scrollbars keep the interface uncluttered, mobile stepping never triggers disorienting auto-scroll, and desktop stepping keeps offsets strictly inside the code/trace panels.
5. **Single Source of Truth**: Every panel on `/` reads from the same deterministic trace, and every C program on `/c-program` stays cleanly typed inside `src/data/cPrograms.ts`.

---

## How This App Helps Students

Introductory programming students—especially in **HSC ICT** and first-year CS courses—often struggle to connect static textbook flowcharts with actual C code. This lab bridges that gap directly:

- **Bridges Flowcharts & C Code**: Switch straight from a visual flowchart loop (`while (B ≠ 0)`) to the exact C loop (`while (b != 0)`) with one click.
- **Line-by-Line Active Reading**: Showing *only* the currently highlighted line's explanation keeps cognitive load low so students focus on one concept (`scanf`, `%`, `!=`, `||`, `long long` overflow safety) at a time.
- **Dry-Run Exam Mastery**: Adjust inputs (e.g., `1900` vs. `2000`, `0!`, `18` & `12`, co-prime `7` & `9`, or invalid `0` & `12`) and trace exact variable updates step by step.
- **Real-World Mental Models**: Combines live visual diagrams, Bangla analogies, edge-case warnings, and sample I/O tests so students understand *why* code is written the way it is.
- **Active Recall & Mobile Revision**: Mini quizzes reinforce common exam traps, while responsive Bangla typography and thumb-friendly mobile bars make pre-exam revision effortless on a phone.

---

## Getting Started

### Prerequisites

- **Node.js** `>= 18`
- **npm** (or `bun`)

### Installation & Local Development

```bash
# 1. Install dependencies
npm install

# 2. Start the development server (http://localhost:3000)
npm run dev

# 3. Type-check the codebase
npm run lint

# 4. Build for production
npm run build

# 5. Preview the production build locally
npm run preview
```

---

## Customization Guide

- **Add a new problem**:
  1. Add its key to `ProblemKey` (and any new input IDs to `InputFieldId`) in `src/types/lab.ts`.
  2. Add its lab definition to `PROBLEMS` and `PROBLEM_ORDER` (plus defaults in `DEFAULT_INPUTS`) in `src/data/problems.ts`.
  3. Add its simulation branch to `buildTrace()` and `computeSummaryResult()` in `src/utils/traceBuilder.ts`.
  4. Add its SVG flowchart layout in `src/components/FlowchartCanvas.tsx` and visual card in `src/components/VisualInsight.tsx`.
  5. Add its matching C program, line-by-line Bangla explanations, and sample I/O to `C_PROGRAMS` in `src/data/cPrograms.ts`.
- **Customize theme or syntax colors**: Edit semantic tokens under `:root` (Light Mode) and `.dark` (Dark Mode) in `src/index.css`—UI surfaces, flowcharts, and C syntax highlighting update together.
- **Update fonts**: Adjust the Google Fonts `<link>` in `index.html` and the `--font-bangla`, `--font-display`, and `--font-mono` variables inside `@theme` in `src/index.css`.

---

## Changelog

All notable changes to this project are documented below following [Keep a Changelog](https://keepachangelog.com/) and [Semantic Versioning](https://semver.org/).

### [1.2.0] — 2026-12-25

#### Added
- **`/c-program` route** using native History API routing (`pushState`, `replaceState`, `popstate`) with `?problem=<key>` URL sync and banner switcher buttons (**`C প্রোগ্রাম দেখুন`** / **`ফ্লোচার্টে ফিরে যান`**).
- **`CProgramView.tsx`**: Side-by-side workspace with high-contrast C code box, single active-line Bangla explanation card, copy-to-clipboard button with fallback, keyboard navigation (`←` up / `→` down), sample input/output cards, and sticky mobile stepping bar.
- **`src/data/cPrograms.ts`**: Exact PDF-aligned C programs and elaborated line-by-line Bangla explanations for all 7 problems (`leap_year.c`, `minmax_three.c`, `print_1_to_200.c`, `factorial.c`, `sum_1_to_n.c`, `odd_square_series.c`, `gcd_lcm.c`).
- **`src/utils/cSyntaxHighlighter.tsx`**: Deterministic Light/Dark C syntax tokenizer with matching `--code-*` and `--syn-*` CSS tokens in `src/index.css`.
- **Problem 07 — GCD & LCM (`গ.সা.গু ও ল.সা.গু`)**: Added Euclidean algorithm steps, live remainder-chain visual (`GcdLcmVisual`), common divisors & LCM formula cards, interactive SVG flowchart, dry-run trace table, analogy, edge cases, mini quiz, and exact PDF C guide (defaults to `18` and `12`).
- **Adaptive 2-column input grid** in `InputControls.tsx` for 2-input problems like GCD & LCM.
- **Optional `showLegend` prop** in `Header.tsx` to hide the flowchart symbol legend when viewing `/c-program`.

#### Changed
- Hidden visible scrollbars on `html`/`body` and C code containers (`.no-scrollbar`) across Chrome, Safari, Edge, and Firefox while keeping scrolling enabled.
- Updated `src/data/cPrograms.ts` (`gcdLcm` lines 11, 13, and 14) title wording from `ভুল` to `মূল` as requested.
- Simplified `Header.tsx` (removed top kicker line) and `ProblemBanner.tsx` (removed inline formula display and stray separator) while keeping `Developed by Md Jaoyad`.

#### Fixed
- Disabled automatic scrolling when tapping **Previous / Next** line buttons on mobile viewports (`< 1024px`) in `CProgramView.tsx` so it only highlights the line and updates the explanation card.
- Added `relative` positioning to the desktop C code scroll container so `offsetTop` calculates accurately relative to the code box instead of the outer page.

### [1.1.0] — Earlier Release

#### Added
- Mobile-first fluid Bangla typography scale (`clamp()`), scroll-snap problem switcher tabs, sticky `MobilePlaybackBar`, and `README.md`.

#### Fixed
- Eliminated unwanted page auto-scroll during Play/Next by switching `TraceTable.tsx` to container-only scrolling (`scrollContainerRef.current.scrollTop`).
- Restored the named `Header` export in `src/components/Header.tsx`.

### [1.0.0] — Initial Release

#### Added
- Modular React 19 + TypeScript + Tailwind CSS v4 architecture covering 6 foundational ICT problems (Leap Year, Largest/Smallest of 3, Print 1–200, Factorial, Sum `1..N`, Odd-Square Series).
- High-contrast Light & Dark mode (`useTheme.ts` + flash-prevention script), Anek Bangla / Noto Serif Bengali / JetBrains Mono fonts, interactive SVG flowcharts, live visual insights, dry-run trace tables, explanations, analogies, edge cases, and self-check mini quizzes.

---

Built as a calm, logical, interactive learning reference by **Md Jaoyad**.
