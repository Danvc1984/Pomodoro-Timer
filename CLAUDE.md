# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev       # Start dev server (Vite, hot reload)
npm run build     # Production build
npm run preview   # Preview production build
npm run lint      # Run ESLint
```

## Architecture

Single-component React app built with Vite and CSS Modules.

- `src/main.jsx` — mounts `<App />` into the DOM
- `src/App.jsx` — thin wrapper that renders `<Pomodoro />`
- `src/components/pomodoro.jsx` — all timer logic lives here
- `src/components/pomodoro.module.css` — scoped styles for the Pomodoro component

**Timer logic** (`pomodoro.jsx`): The `MODES` constant defines the three modes (`work`, `short`, `long`) with their durations and background colors. A `setInterval` inside a `useEffect` drives the countdown; a `useRef` holds the interval ID for cleanup. Mode switches immediately stop the timer and reset `timeLeft`. The body background color is updated via a separate `useEffect` keyed on `mode`.

Styling uses CSS Modules (`styles.*`) with a frosted-glass card centered over a full-viewport colored background.

## Style Rules

All styles must be defined as CSS classes in the relevant `.module.css` file — never use inline styles or `element.style.*` assignments in components. This includes dynamic styles like background color changes on mode switch; use CSS classes (e.g., `.modeWork`, `.modeShort`, `.modeLong`) toggled via `className` instead.
