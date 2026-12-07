# AstroBirthChart — Deployment & Installation Guide

This repository provides **two complete, synchronized implementations** of **AstroBirthChart**:

1. **PHP 8+ Shared Hosting / Hostinger Package** (zero external APIs, zero Composer dependencies)
2. **Vite + React + TypeScript Interactive Web App** (runs on port 3000 via `npm run dev` or builds static assets to `dist/` via `npm run build`)

---

## Option 1: Deploy on Hostinger / Any PHP 8+ Shared Hosting

### Requirements
- PHP **8.0+** (with standard `date`, `json`, and `session` extensions enabled — enabled by default on Hostinger, cPanel, Plesk, and LiteSpeed/Apache).
- Apache `mod_rewrite` enabled for clean URLs (`.htaccess` is included; fallback `.php` URLs also work directly).
- **No database, no Composer, and no paid API keys required.**

### Upload Structure
Upload the following files and folders to your `public_html/` directory:

```text
public_html/
├── .htaccess
├── 404.php
├── index.php
├── birth-chart-calculator.php
├── results.php
├── robots.php
├── robots.txt
├── sitemap.php
├── assets/
│   ├── css/style.css
│   └── js/
│       ├── app.js
│       └── chart.js
├── data/
│   └── cities.json
├── includes/
│   ├── astrology-engine.php
│   ├── footer.php
│   ├── functions.php
│   ├── header.php
│   └── interpretations.php
├── pages/
│   ├── about.php
│   ├── astrology-houses.php
│   ├── contact.php
│   ├── planetary-aspects.php
│   ├── planetary-placements.php
│   ├── privacy-policy.php
│   ├── terms.php
│   └── zodiac-signs.php
└── public/
    └── favicon.svg
```

### Post-Upload Checklist
1. Visit `/sitemap.xml` and `/robots.txt` on your live domain—`sitemap.php` and `robots.php` automatically output your live domain URLs for Google Search Console submission.
2. Visit `/birth-chart-calculator` and verify a sample calculation (e.g. `1995-07-15`, `14:30`, `Karachi, Pakistan`).
3. Verify clean URLs (`/zodiac-signs`, `/planetary-placements`, `/astrology-houses`, `/planetary-aspects`).

---

## Option 2: Run or Build the Node / Vite Preview

```bash
npm install
npm run dev     # Starts live server on port 3000
npm run build   # Builds optimized production bundle into dist/
```
