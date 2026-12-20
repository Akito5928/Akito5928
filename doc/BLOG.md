# Blog Publishing

The blog uses the repository-root `blog/` directory as its only content source. Do not duplicate posts under `src/content/`.

## Directory layout

- `blog/ja/`: Japanese articles
- `blog/en/`: English articles
- `blog/images/`: images shared by articles

Public URLs omit the language directory prefix:

- Japanese: `/blog/{slug}/`
- English: `/en/blog/{slug}/`

## Article format

Create a Markdown file such as `blog/ja/my-first-post.md`:

```md
---
title: "記事タイトル"
description: "記事の概要。検索結果やOGPにも使用します。"
pubDate: 2026-12-20
lang: ja
translationKey: my-first-post
tags:
  - Development
draft: false
---

本文をMarkdownで書きます。
```

English articles use `lang: en` and live under `blog/en/`. Use the same `translationKey` to associate Japanese and English translations. When both published articles share the same key, each article automatically displays a link to its counterpart. The key is optional for articles that have no translation.

## Frontmatter

| Field | Required | Description |
| --- | --- | --- |
| `title` | Yes | Article title |
| `description` | Yes | Short summary |
| `pubDate` | Yes | Publication date |
| `lang` | Yes | `ja` or `en` |
| `updatedDate` | No | Last updated date |
| `translationKey` | No | Shared key for translations |
| `tags` | No | List of tags |
| `draft` | No | Set `true` to exclude from production |

Draft articles are excluded from article lists, tag archives, and static article routes. Keep unfinished writing marked `draft: true`.

## Current implementation

- Markdown collection loads from the root-level `blog/` directory.
- Japanese and English indexes are separate, with 10 articles per page.
- Additional pages use `/blog/page/2/` and `/en/blog/page/2/` URL patterns.
- Tag names link to generated tag archives under `/blog/tags/{tag}/` and `/en/blog/tags/{tag}/`.
- Article detail pages are generated at build time.
- Draft articles are excluded from all public blog routes.
- Article dates, tags, and estimated reading times are shown.
- Article headings (H2/H3) generate a table of contents when present.
- Newer and older article navigation is shown at the bottom of each article.
- Published Japanese/English counterparts sharing the same `translationKey` show a language-switch link near the article title. Draft counterparts are ignored.
- Articles without a published counterpart do not show a misleading language-switch link.
- Reading time is estimated using language-aware character/word counts.

Full-text search is available at `/search/` (Japanese) and `/en/search/` (English). A static search index is generated from published posts only. RSS 2.0 feeds are available at `/rss.xml` and `/en/rss.xml`; each feed contains only its language’s published articles. Sitemap integration and broader SEO checks are scheduled for Phase 5.

## Starter templates

Copy `blog/ja/_template.md` or `blog/en/_template.md` when creating a new article. The templates are intentionally marked `draft: true`; change this to `false` only when the article is ready to publish.
