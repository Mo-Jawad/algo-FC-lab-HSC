# Algorithm & Flowchart Lab (অ্যালগরিদম ও ফ্লোচার্ট ল্যাব)

> *"মুখস্থ নয়, যুক্তিতে বুঝুন"* — **Don't memorize, understand through logic.**

An interactive, Bangla-first educational web application designed to help ICT and introductory computer science students master **algorithms, flowcharts, dry-run tracing, and problem-solving logic** step by step. Built with **React 19**, **TypeScript**, and **Tailwind CSS v4**, featuring a high-contrast dual theme (Light & Dark Mode), responsive mobile-first typography, and live SVG visualizations.

**Builder:** Md Jaoyad

---

## Table of Contents

- [Key Features](#key-features)
- [Included Problems & Learning Coverage](#included-problems--learning-coverage)
- [How It Works (Execution Flow)](#how-it-works-execution-flow)
- [Project File Structure](#project-file-structure)
- [File-by-File Breakdown](#file-by-file-breakdown)
- [Tech Stack](#tech-stack)
- [Key Benefits](#key-benefits)
- [How This App Helps Students](#how-this-app-helps-students)
- [Getting Started](#getting-started)
- [Customization Guide](#customization-guide)

---

## Key Features

- **Synchronized Step-by-Step Execution**: Play, pause, step forward, or reset execution while keeping the **Algorithm Steps**, **Dry-Run Trace Table**, **Live Status Banner**, and **SVG Flowchart** perfectly in sync.
- **Interactive Navigation**: Click any algorithm step, trace table row, or flowchart shape to jump straight to that execution state.
- **High-Contrast Light & Dark Mode**: Powered by semantic CSS custom properties and Tailwind CSS v4 `@custom-variant dark`. Includes a flash-prevention script on load, `prefers-color-scheme` detection, and `localStorage` persistence. Every flowchart shape, connector, arrowhead, and text label dynamically adapts for crisp contrast.
- **Dynamic Visual Insights**: Each problem features a tailored visual diagram (divisibility gates, comparative bars, progress milestones, multiplication chains, staircase bars, and odd-square tiles) that updates instantaneously with user input.
- **Readable Bangla Typography**: Uses **Anek Bangla** for UI, tables, buttons, and flowchart labels, **Noto Serif Bengali** for headings, and **JetBrains Mono** for formulas, code expressions, and tabular numbers.
- **Mobile-First Responsiveness**:
  - Width-responsive fluid typography (`clamp()`) tuned from `320px` phones up to desktop monitors.
  - Scroll-snap problem switcher tabs with a subtle right-edge fade hint.
  - Sticky bottom playback bar with live step counter (`১/৬`).
  - Container-only trace table scrolling so stepping through an algorithm **never** jumps or auto-scrolls the main page.
  - `inputMode="numeric"` and `16px` mobile inputs to prevent unwanted iOS Safari auto-zoom.
- **Accessible & Reduced-Motion Friendly**: Keyboard-navigable flowchart nodes, visible focus rings, dual-coded states (color paired with explicit icons/text such as `হ্যাঁ ✓` / `না ✕`), and `prefers-reduced-motion` support.
- **Built-in Self-Check Quizzes**: Every problem includes an interactive multiple-choice question with immediate educational explanations.

---

## Included Problems & Learning Coverage

| # | Problem | Core Concept | Interactive Controls | Visual Insight Card |
|---|---|---|---|---|
| 01 | **Leap Year (অধিবর্ষ)** | Nested conditional logic (`% 400`, `% 100`, `% 4`) | Year input (`1–9999`) | Live 3-gate divisibility checker + final verdict |
| 02 | **Largest / Smallest of 3 Numbers** | Branching comparisons (`>` / `<`) | Inputs `A`, `B`, `C` + **Largest / Smallest** toggle | Proportional horizontal comparison bars |
| 03 | **Print 1 to 200** | Counter-controlled looping | Max limit (`1–200`) + **Show All 1–200** table toggle | Live range progress bar & milestone scale |
| 04 | **Factorial (`N!`)** | Accumulator multiplication loop & base case `0! = 1` | Integer `N` (`0–12`) | Expanded factor multiplication chain |
| 05 | **Sum `1 + 2 + … + N`** | Accumulator addition loop & Gauss formula | Integer `N` (`1–50`) | Staircase bar diagram with `N(N+1)/2` check |
| 06 | **Odd-Square Series `1² + 3² + … + N²`** | Strided loop (`i += 2`) & squared terms (`i * i`) | Odd base limit `N` (`1–15`) | Scaled square tile blocks showing area sum |

---

## How It Works (Execution Flow)

The app follows a clean, unidirectional **client-side data flow** with zero backend dependency required to run the interactive lab:

1. **User selects a problem or edits an input** (e.g., changes the year from `2000` to `1900`, or switches Problem 2 between *Largest* and *Smallest*).
2. **Configuration resolves dynamically**: `getResolvedProblem()` in `src/data/problems.ts` returns the active problem metadata, formula, Bangla step list, explanations, analogy, edge cases, and quiz.
3. **Trace generation runs deterministically**: `buildTrace()` in `src/utils/traceBuilder.ts` simulates the algorithm step by step and produces an ordered array of `TraceRow` objects—each containing the active `stepId`, traversed flowchart `edge`, branch outcome (`yes` / `no`), table `cells`, and Bangla status `note`.
4. **Live summary computes immediately**: `computeSummaryResult()` derives the final output banner text (e.g., `১৯০০ → Not Leap Year` or `Sum = ৩৫`).
5. **Single `stepIndex` drives every view**: Changing `stepIndex` (via Play timer, Next Step, Reset, clicking a step, clicking a trace row, or clicking a flowchart node) updates:
   - The **InputControls** progress bar and active step explanation banner.
   - The **AlgorithmSteps** active highlight.
   - The **TraceTable** highlighted row (auto-scrolling *only* inside the table box).
   - The **FlowchartCanvas** active node glow, visited node tint, and animated dashed active edge with directional arrowhead.
   - The **VisualInsight** active gate highlight (on applicable problems).
   - The **MobilePlaybackBar** step counter.
6. **Theme state syncs globally**: `useTheme()` toggles the `.dark` class on `<html>`, sets `color-scheme`, and persists the preference in `localStorage`.

---

## Project File Structure

```text
/
├── index.html                        # HTML entry, Google Fonts, SEO metadata, flash-free theme script
├── metadata.json                     # App name and description metadata
├── package.json                      # Dependencies and npm scripts (dev, build, preview, lint)
├── tsconfig.json                     # TypeScript compiler configuration
├── vite.config.ts                    # Vite + React + Tailwind v4 configuration
├── README.md                         # Project documentation (this file)
└── src/
    ├── main.tsx                      # React root mount entry point
    ├── index.css                     # Tailwind v4 setup, theme CSS tokens, fluid type scale, animations
    ├── App.tsx                       # Root state controller and responsive workspace layout
    ├── types/
    │   └── lab.ts                    # Shared TypeScript types and interfaces
    ├── data/
    │   └── problems.ts               # Problem definitions, Bangla content, default inputs, toBn() helper
    ├── utils/
    │   └── traceBuilder.ts           # Deterministic execution trace engine & result calculator
    ├── hooks/
    │   └── useTheme.ts               # Light/Dark mode state hook with localStorage persistence
    └── components/
        ├── Header.tsx                # Emblem, title, theme toggle, symbol legend, problem tabs
        ├── ProblemBanner.tsx         # Active problem badge, formula, title, summary, minmax toggle
        ├── VisualInsight.tsx         # Dynamic problem-specific visual diagram card
        ├── InputControls.tsx         # Live numeric inputs, playback buttons, progress bar, status note
        ├── AlgorithmSteps.tsx        # Clickable Bangla algorithm steps list
        ├── TraceTable.tsx            # Dry-run trace table with container-only scroll & row jump
        ├── FlowchartCanvas.tsx       # Interactive theme-aware SVG flowchart with zoom & arrowheads
        ├── ExplanationSection.tsx    # Step breakdown, collapsible analogy, and edge-case notes
        ├── MiniQuiz.tsx              # Self-check MCQ card with icon + text feedback
        ├── MobilePlaybackBar.tsx     # Sticky bottom playback strip for mobile/tablet viewports
        └── Footer.tsx                # Academic reference footer with builder attribution
```

---

## File-by-File Breakdown

### Root & Configuration Files

| File | Responsibility | How It Works |
|---|---|---|
| `index.html` | Document entry point | Loads `Anek Bangla`, `Noto Serif Bengali`, and `JetBrains Mono` from Google Fonts, sets `<html lang="bn">`, defines meta/OG tags, and runs a tiny inline script to apply `.dark` before first paint so there is no theme flash. |
| `src/index.css` | Styling & design tokens | Declares `@import "tailwindcss";` and `@custom-variant dark (&:where(.dark, .dark *));`. Defines `:root` (light) and `.dark` (dark) CSS variables for surfaces, borders, text, accents, blueprint dots, and SVG flowchart colors. Also defines `.fluid-*` `clamp()` text scales, mobile tab fade, and SVG active-edge dash animation. |
| `src/main.tsx` | Application bootstrap | Mounts `<App />` into `#root` and imports `src/index.css`. |
| `package.json` | Scripts & dependencies | Manages React 19, Vite 8, Tailwind CSS v4, TypeScript, and `lucide-react` icons, with `dev`, `build`, `preview`, and `lint` scripts. |

### Core Logic, State & Data Modules

| File | Responsibility | How It Works |
|---|---|---|
| `src/types/lab.ts` | Type definitions | Defines strict TypeScript interfaces (`ProblemKey`, `MinMaxMode`, `ThemeMode`, `LabInputs`, `ProblemConfig`, `TraceRow`, `QuizItem`, etc.) so all components share a single contract. |
| `src/data/problems.ts` | Content & localization | Stores all 6 problems' titles, formulas, summaries, inputs, steps, explanations, analogies, edge cases, and quizzes. Provides `toBn()` to convert ASCII digits to Bangla numerals and `getResolvedProblem()` to dynamically swap `>` / `<` rules for Problem 2. |
| `src/utils/traceBuilder.ts` | Simulation engine | Implements `buildTrace()` to generate step-by-step execution rows and edge IDs for every problem (including preview vs. full 1–200 sampling) and `computeSummaryResult()` for instant final output calculation. |
| `src/hooks/useTheme.ts` | Dual-theme management | Reads saved theme from `localStorage` (falling back to OS preference), toggles `.dark` on `document.documentElement`, syncs `color-scheme`, and exposes `{ theme, isDark, toggleTheme }`. |
| `src/App.tsx` | Orchestrator & layout | Holds React state (`problemKey`, `minmaxMode`, `inputs`, `stepIndex`, `isPlaying`, `showAll200`, `fcZoom`, `quizAnswers`), runs the auto-playback interval, computes memoized trace & visited nodes, and connects every UI component. |

### UI Components (`src/components/`)

| Component | Responsibility | How It Works |
|---|---|---|
| `Header.tsx` | Top academic bar & navigation | Renders the custom geometric SVG emblem, Bangla title, builder credit, responsive Light/Dark toggle button, compact theme-aware flowchart symbol legend, and horizontal scroll-snap problem tabs. |
| `ProblemBanner.tsx` | Context header | Displays the problem number badge, core mathematical formula/rule, title, summary, and the **Largest / Smallest** segmented toggle when Problem 2 is active. |
| `VisualInsight.tsx` | Concept visualization | Renders one focused, interactive visual per problem (e.g., divisibility gates, bar comparisons, factorial chain, Gauss staircase, odd-square tiles) that updates live as inputs change. |
| `InputControls.tsx` | Parameter & playback deck | Houses numeric inputs (`inputMode="numeric"` to avoid iOS zoom), Play/Pause, Next Step, Reset buttons, step counter, animated progress bar, and the highlighted current-state explanation box. |
| `AlgorithmSteps.tsx` | Interactive step list | Lists all Bangla algorithm steps. Clicking any step jumps playback to its first occurrence in the trace and highlights the active step. |
| `TraceTable.tsx` | Dry-run execution table | Displays tabular step variables with `tabular-nums` alignment and clickable rows. Uses container-only scrolling logic (`scrollContainerRef.scrollTop`) so the outer page never jumps when stepping. Includes the **Show All 1–200** toggle on Problem 3. |
| `FlowchartCanvas.tsx` | Interactive SVG flowchart | Renders crisp vector shapes (oval, parallelogram, rectangle, diamond) on a blueprint dot-grid canvas with directional arrow markers, zoom controls (`85%–160%`), visited-node tint, glowing active node, animated active connector path, and clickable keyboard-accessible shapes. |
| `ExplanationSection.tsx` | Deeper concept notes | Pairs structured step-by-step explanations with collapsible `<details>` cards for the real-world analogy and common edge cases. |
| `MiniQuiz.tsx` | Concept self-check | Presents one targeted MCQ per problem with instant feedback using both color and icons (`CheckCircle2` / `XCircle`) plus an explanation of the correct answer. |
| `MobilePlaybackBar.tsx` | Mobile sticky controls | Fixed compact bar shown only below `lg` viewports with Play/Pause, Next, live step indicator (`১/৬`), and Reset button—respecting mobile safe-area insets. |
| `Footer.tsx` | Attribution bar | Clean theme-aware footer with extra bottom padding on mobile so content is never obscured by the sticky bar. |

---

## Tech Stack

| Layer | Technology | Purpose |
|---|---|---|
| **UI Library** | React 19 | Modular, component-based interactive interface |
| **Language** | TypeScript | Type-safe problem configs, trace rows, and component props |
| **Styling** | Tailwind CSS v4 | Utility-first layout + `@custom-variant dark` dual-theme system |
| **Icons** | `lucide-react` | Crisp functional icons for theme, playback, zoom, and quiz states |
| **Diagrams** | Native Inline SVG | Razor-sharp, scalable, theme-aware flowcharts & arrowheads |
| **Fonts** | Anek Bangla, Noto Serif Bengali, JetBrains Mono | High-legibility Bangla UI, editorial headings, and tabular code/numbers |
| **Build Tool** | Vite 8 | Fast local development server and optimized production bundle |

---

## Key Benefits

1. **Zero Setup & Instant Feedback**: Runs entirely in the browser—no server, database, or account required to explore all six problems.
2. **Modular & Easy to Extend**: Adding a new ICT problem only requires adding an entry to `src/data/problems.ts`, a trace branch in `src/utils/traceBuilder.ts`, an SVG layout in `src/components/FlowchartCanvas.tsx`, and (optionally) a visual in `src/components/VisualInsight.tsx`.
3. **True High-Contrast Accessibility**: Both Light and Dark modes were engineered with dedicated semantic color tokens so text, borders, diamonds, arrows, and labels remain effortlessly legible in bright classrooms or late-night study sessions.
4. **Smooth, Distraction-Free UX**: Eliminates unwanted page jumping during step-by-step playback, keeps mobile controls within thumb reach, and respects reduced-motion preferences.
5. **Single Source of Truth**: Every panel (steps, table, flowchart, visual card, status note) reads from the same generated trace, guaranteeing zero mismatch between theory and simulation.

---

## How This App Helps Students

Introductory programming students—especially in **HSC ICT** and first-year computer science courses—often struggle when memorizing flowcharts from static textbook pages without seeing *how* variables change at each step. This lab bridges that gap directly:

- **Turns Abstract Logic into Motion**: Instead of imagining what happens inside a loop or nested `if-else`, students literally watch the active arrow animate from decision diamond to output box.
- **Builds Dry-Run Mastery for Exams**: By changing inputs (e.g., testing edge cases like `1900` vs. `2000`, equal numbers, `0!`, or even `N` in an odd-square series) and clicking through the **Dry-Run Trace Table**, students learn how to trace code accurately on paper.
- **Connects Math, Real Life & Code**: The combination of **Visual Insight** diagrams, **Real-World Analogies** (calendar leap rules, roll call, coin savings, square tiles), and **Edge Cases** ensures students understand *why* initialization (`Sum = 0`, `Fact = 1`) and increment steps (`N = N + 1`, `i = i + 2`) matter.
- **Lowers Language Barriers**: Native, clear Bangla explanations paired with standard English programming terms (`Leap Year`, `Factorial`, `Dry-Run Trace`, `Infinite Loop`) prepare students for both Bangla-medium exams and global CS terminology.
- **Reinforces Retention Through Active Recall**: Ending each lesson with a focused **Mini Self-Check** quiz immediately tests the exact misconception students most frequently miss (like `1900` being a non-leap year or `0! = 1`).
- **Study Anywhere on Any Device**: Properly scaled Bangla typography and sticky mobile playback controls make it genuinely comfortable to revise on a smartphone before class or exams.

---

## Getting Started

### Prerequisites

- **Node.js** `>= 18`
- **npm** (or `bun`)

### Installation & Local Development

```bash
# 1. Install dependencies
npm install

# 2. Start the development server (runs on http://localhost:3000)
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
  1. Add the problem key to `ProblemKey` (and any new input IDs to `InputFieldId`) in `src/types/lab.ts`.
  2. Define its metadata, Bangla steps, explanations, analogy, edge cases, and quiz in `src/data/problems.ts` and append its key to `PROBLEM_ORDER`.
  3. Add its simulation logic to `buildTrace()` and `computeSummaryResult()` in `src/utils/traceBuilder.ts`.
  4. Add its SVG node/edge layout in `src/components/FlowchartCanvas.tsx`.
  5. Add a matching visual card in `src/components/VisualInsight.tsx`.
- **Customize theme colors**: Edit the semantic CSS variables under `:root` (Light Mode) and `.dark` (Dark Mode) in `src/index.css`—all components and SVG flowchart shapes will update automatically.
- **Change Bangla or monospace fonts**: Update the Google Fonts `<link>` in `index.html` and the `--font-bangla`, `--font-display`, and `--font-mono` tokens inside `@theme` in `src/index.css`.

---

Built as a calm, logical, interactive learning reference by **Md Jaoyad**.
