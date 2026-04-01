# Flora Islop

Flora Islop is a React prank web app (anagram of April Fools) that assigns a prank page per visitor and keeps it locked for a single browser session.

## Features

- Multiple prank page variants, each with a different prank scenario
- Deterministic assignment by visitor IP when available
- Session-locked page mapping so refreshes do not change the prank
- Dev-only all-pages viewer route at `/all-pages`
- Production/start mode randomizes generated prank links
- Fast prank reveal mode with host tips
- LAN-ready local runtime defaults
- Docker support for one-command container hosting
- Vercel-ready SPA deployment config

## Local Development

```bash
npm install
npm run dev
```

This starts Vite on `0.0.0.0:5173` so devices on your LAN can access it.

Dev viewer for all prank pages:

- `http://YOUR_LOCAL_IP:5173/all-pages`

From the same LAN, open:

- `http://YOUR_LOCAL_IP:5173`

Find your IP with:

```bash
hostname -I
```

## Localhost-Only Development

```bash
npm run dev:local
```

## Production Preview

```bash
npm run build
npm run preview
```

Or run:

```bash
npm run start
```

`npm run start` builds and serves preview on `0.0.0.0:4173`. In this mode, copied prank links are randomized.

Preview runs on `0.0.0.0:4173`.

LAN preview URL:

- `http://YOUR_LOCAL_IP:4173`

## Docker

Build and run with Docker Compose:

```bash
docker compose up --build
```

The app is served on port `8080`.

LAN Docker URL:

- `http://YOUR_LOCAL_IP:8080`

Build/run manually:

```bash
docker build -t flora-islop .
docker run --rm -p 8080:80 flora-islop
```

## Vercel Deployment

The repo includes `vercel.json` for SPA routing.

Deploy steps:

1. Import this folder into Vercel.
2. Framework preset: `Vite`.
3. Build command: `npm run build`.
4. Output directory: `dist`.

## Scripts

- `npm run dev` - LAN-enabled development server on `5173`
- `npm run dev:local` - localhost-only development server on `5173`
- `npm run build` - production build
- `npm run start` - build + LAN-enabled preview server on `4173` with randomized prank links
- `npm run preview` - LAN-enabled preview server on `4173`
- `npm run lint` - ESLint checks
