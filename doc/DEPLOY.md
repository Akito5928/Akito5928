# Deployment

The production domain is `https://akito5928.f5.si`.

## GitHub Pages

1. Open repository Settings → Pages.
2. Set the build and deployment source to **GitHub Actions**.
3. Keep the custom domain as `akito5928.f5.si`.
4. Ensure HTTPS enforcement is enabled when GitHub makes it available.

The root `CNAME` file is intentionally tracked. DNS is managed separately.

## Automatic deployment

A push to `main` runs `.github/workflows/deploy.yml`. The workflow installs dependencies, runs Astro checks, builds `dist/`, and deploys it.

Pull requests are not required for this project; direct commits to `main` are the agreed workflow.
