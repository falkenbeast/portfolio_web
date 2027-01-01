# Hosting & Future Integration Guide (`falkenbeast.in`)

This document describes how to host the personal portfolio at the root domain and safely mount **TrainTrack** later without conflict.

## 1. Domain Layout

| Path | Application | Status |
| --- | --- | --- |
| `https://falkenbeast.in/` | Ayush Srivastava personal portfolio (this repo) | Ready for static hosting |
| `https://falkenbeast.in/traintrack` | TrainTrack standalone web app (separate repo) | Future deployment |

## 2. Portfolio Deployment Requirements

- Build output directory: `dist/`
- Build command: `npm run build`
- `vite.config.ts` uses `base: '/'`.
- Output is purely static HTML, CSS, JS, SVG, `robots.txt`, and `sitemap.xml` — no backend, database, or environment secrets are required.
- Supported hosts: Cloudflare Pages, Vercel, Netlify, Nginx/Caddy VPS, or any static host serving HTTPS.

## 3. Keeping `/traintrack` Isolated

The portfolio is a single-page application using **hash anchors** (`#home`, `#about`, `#skills`, `#projects`, `#contact`) — it does **not** use History API catch-all routing or claim `/traintrack`.

When configuring your host or reverse proxy:

### Nginx Example
```nginx
server {
    server_name falkenbeast.in www.falkenbeast.in;

    # Portfolio root
    location / {
        root /var/www/portfolio/dist;
        try_files $uri $uri/ /index.html;
    }

    # Future TrainTrack app — must be evaluated before the catch-all
    location /traintrack/ {
        # Either proxy_pass to TrainTrack container/service
        # or serve TrainTrack's static dist built with base: '/traintrack/'
    }
}
```

### Vercel / Cloudflare / Netlify
- Avoid overly broad SPA rewrites that swallow `/traintrack` or `/traintrack/*`.
- Add a dedicated route/rewrite rule for `/traintrack` pointing to TrainTrack's deployment **above** any fallback rule.
- Configure TrainTrack's own Vite `base` (when ready) to `/traintrack/` and its API paths accordingly in the TrainTrack repository.

## 4. Activating Pending Links

All placeholder links are centralized so you only edit two files:

1. **Social URLs** — `src/config/social.ts`
   - Replace `null` values for `github`, `linkedin`, `instagram`, `facebook`.
   - Unconfigured links stay hidden automatically.

2. **Project Links** — `src/config/projects.ts`
   - Update `PROJECT_DESTINATIONS.traintrack` to `'https://falkenbeast.in/traintrack'` once TrainTrack is live.
   - Add verified public URLs for other projects or repositories in `PROJECT_DESTINATIONS` and `PROJECT_REPOS`.

## 5. Security & SEO Notes

- Canonical URL is set to `https://falkenbeast.in/`.
- `public/robots.txt` and `public/sitemap.xml` are included; once TrainTrack launches, you can link its sitemap or add its URL to `sitemap.xml`.
- Consider adding standard HTTP security headers at the hosting layer (`X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `X-Frame-Options: DENY`).
