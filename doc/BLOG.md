# Blog Publishing

The blog uses the repository-root `blog/` directory as its only content source. Do not duplicate posts under `src/content/`.

## Directory layout

- `blog/ja/`: Japanese articles
- `blog/en/`: English articles
- `blog/images/`: images shared by articles

Public URLs omit the language directory prefix:

- Japanese: `/blog/{slug}/`
- English: `/en/blog/{slug}/`

## Create a post (recommended)

Use the built-in generator from the repository root:

```bash
npm run new:post -- ja my-first-post
npm run new:post -- en my-first-post
```

The command creates a dated Markdown file with the required metadata, a translation key, and a small writing outline. Use lowercase English letters, numbers, and hyphens for the slug. The file is created under `blog/ja/` or `blog/en/`.

New files start with `draft: true`, so unfinished writing is never published accidentally. When the article is ready, change it to `draft: false`.

## Article format

A generated Japanese article looks like this:

```md
---
title: "記事タイトル"
description: "記事の概要。検索結果やOGPにも使用します。"
pubDate: 2026-12-29
lang: ja
translationKey: my-first-post
tags: []
draft: true
---

## はじめに

本文をMarkdownで書きます。

## 本文

## まとめ
```

English articles use `lang: en` and live under `blog/en/`. Use the same `translationKey` to associate Japanese and English translations. When both published articles share the same key, each article automatically displays a link to its counterpart.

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
| `ogImage` | No | Article-specific social preview image |
| `draft` | No | Set `true` to exclude from production |

## Write and publish

1. Run the generator.
2. Edit the title and description at the top of the generated file.
3. Write the article using Markdown headings, lists, links, images, and code fences.
4. Add optional tags in `tags: [Astro, Development]`.
5. Set `draft: false` when ready to publish.
6. Preview locally with `npm run dev`.
7. Commit and push to `main`. GitHub Actions builds and deploys the site.

## Local preview

```bash
npm install
npm run dev
```

Open the local address printed by Astro.

## Current implementation

- Markdown collection loads from the root-level `blog/` directory.
- Japanese and English indexes are separate, with 10 articles per page.
- Tag archives, article detail pages, reading time, table of contents, and newer/older navigation are generated at build time.
- Published Japanese/English counterparts sharing the same `translationKey` show a language-switch link.
- Static full-text search and RSS feeds are available in both languages.
