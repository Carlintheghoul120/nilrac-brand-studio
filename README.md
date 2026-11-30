# Nilrac Brand Studio

Standalone marketing campaign workspace for **Nilrac**. This is separate from the portfolio repository. No API keys or paid services are needed.

## Features

- Prebuilt campaigns promoting websites, applications, and business systems
- Editable promotional copy and calls to action
- In-browser visual ads with image uploads and PNG export
- Browser-based editing, no server uploads
- React + Vite app with a self-contained zero-API creative engine

> Caption generation is template-based, not generative AI. This tool does not automatically publish or run paid ads.

## Local development

```bash
npm install
npm run dev
```

## Deployment to GitHub Pages

1. Create a repository named `nilrac-brand-studio` on your GitHub account (do **not** initialize it with a README).
2. Upload this project's files, preserving folders, or push via Git:

```bash
git init
git add .
git commit -m "Initial Nilrac Brand Studio"
git branch -M main
git remote add origin https://github.com/Carlintheghoul120/nilrac-brand-studio.git
git push -u origin main
```

3. In the repository go to **Settings → Pages → Build and deployment** and select **GitHub Actions**.
4. The included workflow builds and publishes on pushes to `main`.
5. Visit `https://carlintheghoul120.github.io/nilrac-brand-studio/` after deployment (assuming default GitHub Pages settings).

## Privacy

GitHub Pages serves public sites. This repository's generated workspace is **not protected by authentication**. Do not store secrets or private client assets in Git. Uploaded images are processed within your browser.

## Architecture

- `src/BrandStudio.jsx`: React component
- `public/brand-studio/index.html`: existing self-contained zero-API ad composer
- `.github/workflows/deploy.yml`: Pages deployment

The embedded editor was carried over from the earlier Nilrac Brand Studio prototype. The React shell allows future replacement of the embedded engine with native components.
