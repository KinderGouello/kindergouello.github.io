# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is an Astro-based static site for Gouello Consulting, a personal portfolio and consulting website deployed to GitHub Pages. The site is bilingual (English/French) with a blog and homepage.

## Commands

```bash
# Development
npm run dev          # Start dev server at localhost:4321
npm run build        # Build site (runs astro check then astro build)
npm run preview      # Preview production build locally

# Deployment
# Site builds automatically via GitHub Actions and deploys to GitHub Pages
# Site URL: https://kindergouello.github.io
```

## Architecture

### Bilingual (i18n) System

The site supports English and French with URL-based language detection:
- English routes: `/en/*` (default)
- French routes: `/fr/*`
- Language detection happens in `src/utils/i18n.ts` via `getLanguageFromUrl()`
- Translations stored in `src/data/{lang}/` as TypeScript objects
- All pages and blog posts must specify their language

### Content Collections

Blog posts use Astro's content collections system:
- Content files: `src/content/blog/{lang}/*.mdx`
- Schema defined in `src/content/config.ts`
- Required frontmatter: `title`, `description`, `publishDate`, `category`, `tags`, `lang`, `draft`, `featured`
- Categories: `engineering`, `leadership`, `consulting`

**Important slug behavior:**
- Files in `src/content/blog/en/filename.mdx` generate routes at `/en/blog/filename`
- The language prefix is automatically stripped from slugs in `[...slug].astro`
- Do NOT include language prefix in MDX filenames

### Routing Structure

```
src/pages/
├── index.astro              # Redirects to /en/
├── en/
│   ├── index.astro         # English homepage
│   └── blog/
│       ├── index.astro     # Blog listing
│       └── [...slug].astro # Individual posts
└── fr/
    ├── index.astro         # French homepage
    └── blog/
        ├── index.astro     # Blog listing
        └── [...slug].astro # Individual posts
```

### TypeScript Path Aliases

Use these import aliases (configured in tsconfig.json):
```typescript
@components/*  → src/components/*
@layouts/*     → src/layouts/*
@styles/*      → src/styles/*
@content/*     → src/content/*
@utils/*       → src/utils/*
@types/*       → src/types/*
@data/*        → src/data/*
```

### Component Organization

```
src/components/
├── homepage/    # Homepage-specific components (Hero, Capabilities, etc.)
├── layout/      # Site-wide layout (Header, Footer)
├── blog/        # Blog-related components (ArticleCard)
├── i18n/        # Language switching components
└── common/      # Shared reusable components
```

### Layouts

- `BaseLayout.astro`: Base HTML shell with SEO meta tags, language alternates, Open Graph
- `ArticleLayout.astro`: Blog post layout extending BaseLayout

### Styling System

**SCSS with Design Tokens:**
- Design tokens in `src/styles/variables.scss` (colors, typography, spacing, breakpoints)
- Variables automatically imported globally via Vite config
- Base styles in `src/styles/base/` (_reset.scss, _typography.scss)
- Global styles in `src/styles/global.scss`

**Key design system values:**
- Fonts: `$font-display` (Lora), `$font-body` (Inter)
- Colors: Light editorial theme with `$color-bg-primary`, `$color-text-primary`, `$color-accent`
- Spacing: 8px base system (`$space-1` to `$space-20`)
- Breakpoints: `$bp-mobile` (640px), `$bp-tablet` (768px), `$bp-desktop` (1024px), `$bp-wide` (1280px)

Use SCSS variables directly in component styles without importing.

### Data-Driven Content

Homepage content stored as typed objects in `src/data/{lang}/homepage.ts`:
```typescript
export const homepage = {
  hero: { headline, subheading, description, cta1, cta2 },
  trustBand: [...],
  mindset: [...],
  capabilities: [...],
  consulting: { title, services, cta }
}
```

Navigation data in `src/data/{lang}/navigation.ts`.

## Key Patterns

1. **Language-aware pages**: Get language from URL via `getLanguageFromUrl(Astro.url)` and load corresponding data
2. **SEO setup**: BaseLayout handles canonical URLs, language alternates, Open Graph, Twitter Cards
3. **Static generation**: All routes generated at build time via `getStaticPaths()`
4. **Content filtering**: Filter blog posts by language and draft status in getStaticPaths

## Adding New Content

**Blog Post:**
1. Create MDX file in `src/content/blog/{lang}/filename.mdx`
2. Add required frontmatter (see schema in config.ts)
3. Content will auto-generate route at `/{lang}/blog/filename`

**Homepage Section:**
1. Update data in `src/data/{lang}/homepage.ts`
2. Create component in `src/components/homepage/`
3. Import and use in `src/pages/{lang}/index.astro`

**New Page:**
1. Create in `src/pages/{lang}/pagename.astro`
2. Use BaseLayout or ArticleLayout
3. Add navigation link in `src/data/{lang}/navigation.ts`
