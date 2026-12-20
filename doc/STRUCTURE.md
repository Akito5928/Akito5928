# Repository Structure

The repository root is the Astro application.

- `src/`: application source
- `src/components/`: reusable UI components
- `src/layouts/`: page layouts
- `src/pages/`: file-based routes
- `src/styles/`: global styles and design tokens
- `src/config/`: site and profile configuration
- `src/i18n/`: translations
- `blog/`: canonical Markdown blog content
- `blog/images/`: blog images
- `public/`: static assets copied as-is
- `doc/`: project documentation
- `.github/workflows/`: CI and deployment

Blog content must have a single source of truth in the top-level `blog/` directory. Do not duplicate articles under `src/content/`.
