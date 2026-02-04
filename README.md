# Historic Quote UI (Vite + React) + GitHub Pages Actions

This is a Vite + React UI for the **Historic Quote of the Day** Spring backend.

## API
Set the backend base URL in `.env`:

```bash
VITE_API_BASE_URL=http://localhost:9026
```

The UI expects:
- `GET /quote/today`
- `GET /quote/history`

## Run locally

```bash
npm install
npm run dev
```

## Deploy (GitHub Pages)

This repo includes a GitHub Actions workflow at `.github/workflows/deploy.yml` that builds and deploys `dist/` to GitHub Pages.

Make sure you enable **Settings → Pages → Source: GitHub Actions**.
