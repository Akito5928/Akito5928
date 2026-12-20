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

English articles use `lang: en` and live under `blog/en/`. Use the same `translationKey` to associate Japanese and English translations. The key is optional until translation switching is implemented.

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

Draft articles are excluded from article lists and static article routes. Keep unfinished writing marked `draft: true`.

## Current implementation

- Markdown collection loads from the root-level `blog/` directory.
- Japanese and English indexes are separate.
- Article detail pages are generated at build time.
- Draft articles are excluded.
- Article dates and tags are shown on indexes and detail pages.

Pagination, tag archives, table of contents, translation links, reading-time estimates, search, RSS, and sitemap integration are scheduled for subsequent blog-engine work.


## Starter templates

Copy `blog/ja/_template.md` or `blog/en/_template.md` when creating a new article. The templates are intentionally marked `draft: true`; change this to `false` only when the article is ready to publish.
