# SEO and Search Engine Configuration

## Canonical URLs and language alternates

Every page rendered through `BaseLayout` has an absolute canonical URL based on the configured site URL. Japanese and English pages emit `ja`, `en`, and `x-default` hreflang links.

For ordinary paired pages, the counterpart is derived from the matching route under `/en/`. Blog detail pages pass explicit alternates: an alternate-language URL is emitted only when a published translation sharing the same `translationKey` exists.

## Open Graph and X Cards

The shared default social preview is `public/og-default.svg`. Pages can override it through the `image` prop on `BaseLayout`. Blog articles may set `ogImage` in Markdown frontmatter; use an absolute URL or a path rooted at the site, such as `/blog/images/example.png`.

Open Graph title, description, URL, locale, site name, image, and image alt are emitted. X receives a `summary_large_image` card with matching title, description, and image.

## Sitemap

The `@astrojs/sitemap` integration generates `sitemap-index.xml` and its page sitemap during the static build. Search pages, the search JSON index, RSS endpoints, robots.txt, and the 404 page are excluded.

## robots.txt

The generated `/robots.txt` allows normal crawling, discourages indexing of the on-site search interface and its JSON index, and advertises the sitemap index.

## Structured data

The common layout emits Person and WebSite JSON-LD. Blog detail pages additionally emit BlogPosting with title, description, publication/update dates, language, canonical URL, author, and optional article image. JSON-LD is serialized with less-than characters escaped.

## Privacy

No analytics, advertising tags, or third-party tracking scripts are added.
