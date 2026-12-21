# Release Checklist

Project: Akito's Website  
Production URL: https://akito5928.f5.si  
Repository: https://github.com/Akito5928/Akito5928  
Release target: v1.0 website launch

## Automated verification

- [x] Astro project validation passes in GitHub Actions.
- [x] Static production build passes in GitHub Actions.
- [x] Pages artifact is uploaded successfully.
- [x] GitHub Pages deployment job completes successfully.
- [x] Deployment workflow runs on pushes to `main`.
- [x] Custom domain is configured in the repository.
- [x] Sitemap integration is enabled.
- [x] Search, RSS, robots.txt, and 404 output are excluded from the sitemap.
- [x] robots.txt advertises the sitemap index.
- [x] Canonical URLs, language alternates, Open Graph, X cards, and JSON-LD are emitted by the shared layout.
- [x] Search pages declare noindex.
- [x] No analytics, advertising, or tracking scripts are part of the project.

## Manual browser verification

Check the deployed site in a normal browser before announcing the release:

- [ ] Japanese home page: `/`
- [ ] English home page: `/en/`
- [ ] Main navigation and language switch
- [ ] Light and dark theme, including persistence after reload
- [ ] About, Projects, Links, and Contact pages in both languages
- [ ] Blog index, article page, tags, pagination, RSS, and search
- [ ] Search results and empty-result state
- [ ] Mobile layout at a narrow viewport; no unintended horizontal scrolling
- [ ] Keyboard navigation and visible focus indicators
- [ ] Unknown URL displays the custom 404 page
- [ ] `/robots.txt` and `/sitemap-index.xml` load successfully
- [ ] Browser console has no application errors
- [ ] Social preview is checked with a platform preview/debugger

## Notes

- GitHub Actions confirms validation, build, artifact upload, and deployment. It does not replace checking the rendered site in a real browser.
- The default social preview is currently SVG. Some social platforms have limited SVG support; if a preview does not render, provide a PNG or JPEG fallback.
- Contact email and external form provider remain intentionally unset until public details are approved.
- Analytics and third-party tracking remain intentionally absent.

## Release decision

The repository's automated deployment pipeline is green. Mark the manual items above only after checking the live site; do not treat a successful CI run alone as proof of every browser-visible behavior.
