# TAIYAWEB

TAIYA HOME 静态官网。纯 HTML/CSS/JavaScript，无构建依赖。

## Run locally

```bash
cd TAIYAWEB
python -m http.server 4181 --bind 127.0.0.1
```

Open: `http://127.0.0.1:4181/`

or:

```bash
npm run dev
```

## Build

No build step. The root directory is production-ready static output.

```bash
npm run build
```

## Structure

- `index.html` — homepage
- `about.html` — team / About
- `brands.html` — brand portfolio
- `services.html` — service overview
- `service-*.html` — five service detail pages
- `assets/css/` — styles
- `assets/js/` — navigation, interactions, i18n
- `assets/images/` — brand, team and service imagery
- `assets/fonts/` — self-hosted Inter fonts

See `TAIYAWEB_HANDOFF.md` for progress, image audit and remaining tasks.
