# Akito's Website — Official Specification

Version: 1.2.0

The authoritative project specification is maintained in the project planning conversation and this document is its repository copy.

## Product

A lightweight, minimalist personal website for Akito, hosted on GitHub Pages at https://akito5928.f5.si using the existing Akito5928 repository.

## Technology

- Astro + TypeScript
- Static Site Generation
- npm
- GitHub Actions
- Markdown blog content
- No analytics, advertisements, or unnecessary tracking

## Main sections

- Home
- About
- Projects
- Blog
- Links
- Contact
- 404

## Languages and themes

- Japanese at /
- English at /en/
- JA/EN language switch
- Light and dark themes
- Respect system preference on first visit and persist manual theme selection

## Blog

The root-level blog/ directory is the only source of truth.

- blog/ja/ and blog/en/ contain Markdown articles
- blog/images/ contains article images
- Discover articles automatically at build time
- Pair translations using translationKey
- Exclude drafts from production pages, search, RSS, and sitemap
- Optional ogImage frontmatter for article-specific social previews
- Sort newest first
- 10 articles per page
- Tags, article pages, table of contents, previous/next navigation, reading time, RSS, and static full-text search

## SEO and privacy

- Absolute canonical URLs on all shared-layout pages
- Japanese/English hreflang and x-default alternates
- Open Graph and X summary_large_image metadata
- Shared default social preview with per-page and per-article overrides
- Generated XML sitemap; search pages, search index, RSS and 404 excluded
- robots.txt with sitemap discovery and search-interface crawl directives
- Person, WebSite, and BlogPosting JSON-LD
- No analytics, advertising, or tracking scripts

## Contact

Use a configurable external static-form provider when selected, plus a mailto fallback. Do not expose private credentials in client-side code. The public email and provider remain unset until supplied/approved.

## Deployment

Use the existing repository and direct commits to main. GitHub Actions builds and deploys dist/ to GitHub Pages. The custom domain is akito5928.f5.si.

## Implementation phases

1. Foundation and deployment
2. Main website pages
3. Internationalization
4. Blog engine
5. SEO, search, theme, and refinements
6. Whole-site responsive and accessibility refinement
7. Pre-publication verification and release

Phase 7 completion criteria are tracked in [RELEASE_CHECKLIST.md](./RELEASE_CHECKLIST.md).

The exact behavior must satisfy the acceptance criteria in the project specification. See the other files in this directory for implementation and operation details.
