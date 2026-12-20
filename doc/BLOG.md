# Blog Publishing

The planned canonical content locations are:

- Japanese: `blog/ja/`
- English: `blog/en/`
- Images: `blog/images/`

Each article is a Markdown file with YAML frontmatter. The blog content loader, validation rules, translation pairing, search index, RSS, and article routes will be implemented in the blog phase.

Draft articles must use `draft: true` and must never appear in production output, search, RSS, or sitemap.
