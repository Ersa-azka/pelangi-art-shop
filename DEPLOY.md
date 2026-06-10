# Pelangi Art Shop — Deploy Guide

Static site (HTML/CSS/JS). No build step. Just upload the folder to any static host.

## Deploy options

**Netlify / Vercel / Cloudflare Pages (drag-and-drop)**
- Build command: _none_
- Publish directory: this folder (`pelangi-website/`)
- Drag the folder into the dashboard, or connect the repo and set the publish dir.

**Any web server / S3 / nginx / Apache**
- Copy the whole folder to the web root. `index.html` is the entry point.

**Local preview** (the `fetch()` for the catalog PDFs and the video need HTTP, not `file://`):
```
python -m http.server 8000
# then open http://localhost:8000/
```

## What's already real (from the design iterations)
- WhatsApp number: **+62 857-8512-9301** (wired into every CTA via `site.js`).
- Address: **Jl. Teuku Umar Barat No.130, Kerobokan Kelod, Badung, Bali 80361**.
- Hours: Mon–Sat · 9.00–17.00 WITA.
- Real product photos and 5 downloadable catalog PDFs (`catalogs/`).
- Bilingual EN/ID with a persistent toggle.

## One step that needs your production domain
Social-share/canonical tags currently use relative image paths. Once you know the final
URL, edit the `<head>` of each `.html` and set absolute URLs so link previews render:
- Add `<link rel="canonical" href="https://your-domain.com/…">`
- Add `<meta property="og:url" content="https://your-domain.com/…">`
- Change the `og:image` / `twitter:image` from `media/…` to the absolute `https://…` path.
- Uncomment the `Sitemap:` line in `robots.txt`.

## Notes
- `media/hero.mp4` is a web-optimized 1080p H.264 clip (~3.7 MB, faststart enabled),
  downscaled from the original 4K. It autoplays muted/looped as the hero background.
- All fonts load from Google Fonts (Cormorant Garamond, Hanken Grotesk, IBM Plex Mono, Cabin).
- GSAP + ScrollTrigger load from cdnjs for the parallax gallery.
