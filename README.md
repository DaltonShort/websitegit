# websitegit

Dalton Short's personal portfolio site — React 19 + Vite, Firebase (Google auth + Firestore), EmailJS contact form.

Live: https://daltonshort.github.io/websitegit/

## Develop

```bash
npm install
npm run dev     # http://localhost:5173/websitegit/
npm run lint
npm run build
```

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`, which lints, builds and publishes `dist/` to the `gh-pages` branch (GitHub Pages source). Pull requests run lint + build only. `npm run deploy` still works for a manual deploy.

Deep links (e.g. `/websitegit/projects`) work via `public/404.html`, which redirects to the app, and a small script in `index.html` that restores the path.
