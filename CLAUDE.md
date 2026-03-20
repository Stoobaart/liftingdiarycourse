# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## IMPORTANT: Docs-First Rule

**Before generating any code, Claude Code MUST first read and refer to the relevant documentation files in the `/docs` directory.** All implementation decisions should align with the guidelines, patterns, and specifications found there. Do not generate code based on assumptions — check `/docs` first.

## Commands

```bash
npm run dev      # Start development server at http://localhost:3000
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

## Architecture

This is a **Next.js 16** app using the **App Router** (`src/app/`), **React 19**, **TypeScript** (strict mode), and **Tailwind CSS v4**.

- `src/app/layout.tsx` — Root layout with Geist font variables applied to `<body>`
- `src/app/page.tsx` — Home page (currently the default create-next-app starter)
- `src/app/globals.css` — Global styles

**Path alias:** `@/` maps to `src/`.

ESLint uses `eslint-config-next/core-web-vitals` and `eslint-config-next/typescript`.
