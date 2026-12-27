# Projects page

The Projects pages are generated from the cached GitHub repository metadata in
`src/data/projects-cache.json`.

## Add a project

Add the `portfolio` topic to a public repository owned by
[`Akito5928`](https://github.com/Akito5928). The next scheduled sync (daily)
or a manual run of the **Deploy to GitHub Pages** workflow will include it.

The following repositories are also explicitly included to preserve the
existing curated portfolio: BTE, Arbor, Meloa, Frontline, and NVB. These entries
remain subject to the public, non-fork, non-archived checks.

## Customize presentation

Edit `src/config/projects.json`:

- `featured`: featured repositories, in display order.
- `include`: repositories included even without the `portfolio` topic.
- `exclude`: repositories that must never appear.
- `overrides`: optional Japanese and English descriptions.

The `exclude` list takes precedence over both `include` and the topic.

## Refresh and fallback

The GitHub Actions workflow syncs repository metadata before the Astro build.
After a successful build, it commits an updated cache to `main` when the cache
has changed. If GitHub API access fails, the last committed cache is retained
and used for the build. The website itself does not call the GitHub API in a
visitor's browser.
