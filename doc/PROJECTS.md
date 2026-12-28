# Projects page

The Projects pages are generated from the cached GitHub repository metadata in
`src/data/projects-cache.json`.

## Automatic inclusion

Every public repository owned by
[`Akito5928`](https://github.com/Akito5928) is included automatically. No
GitHub topic or manual inclusion list is required. Public forks and archived
repositories are included as well.

The next scheduled sync (daily), or a manual run of the **Deploy to GitHub
Pages** workflow, refreshes the list. Repositories that become private or are
deleted disappear on the next successful sync.

## Uniform presentation

Every repository uses the same card structure and display priority. There is
no Featured status, pinned list, or per-repository sort priority. Entries are
ordered by most recently pushed, then by name.

Edit `src/config/projects.json` only when a repository needs a localized
Japanese or English description. The optional `exclude` list is reserved for
explicit exceptions; by default it is empty.

## Refresh and fallback

The GitHub Actions workflow syncs repository metadata before the Astro build.
After a successful build, it commits an updated cache to `main` when the cache
has changed. If GitHub API access fails, the last committed cache is retained
and used for the build. The website itself does not call the GitHub API in a
visitor's browser.
