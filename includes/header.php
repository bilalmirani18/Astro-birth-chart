<?php
declare(strict_types=1);

$pageTitle = $pageTitle ?? 'AstroBirthChart — Free Online Astrology Birth Chart Calculator';
$pageDescription = $pageDescription ?? 'Calculate your accurate astrology birth chart online for free. Explore Sun, Moon, and Rising signs, houses, aspects, and interpretations.';
$pageCanonicalPath = $pageCanonicalPath ?? '/';
$activeNav = $activeNav ?? '';
$robotsMeta = $robotsMeta ?? 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';
$isNoindex = str_starts_with($robotsMeta, 'noindex');
$baseUrl = get_site_base_url();
$canonicalUrl = rtrim($baseUrl, '/') . ($pageCanonicalPath === '/' ? '/' : $pageCanonicalPath);
?>
<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="robots" content="<?= e($robotsMeta) ?>" />
  <meta name="googlebot" content="<?= e($isNoindex ? 'noindex, follow' : 'index, follow') ?>" />
  <title><?= e($pageTitle) ?></title>
  <meta name="description" content="<?= e($pageDescription) ?>" />
  <?php if (!$isNoindex): ?>
  <link rel="canonical" href="<?= e($canonicalUrl) ?>" />
  <?php endif; ?>
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="AstroBirthChart" />
  <meta property="og:title" content="<?= e($pageTitle) ?>" />
  <meta property="og:description" content="<?= e($pageDescription) ?>" />
  <meta property="og:url" content="<?= e($canonicalUrl) ?>" />
  <meta property="og:image" content="<?= e($baseUrl . '/public/logo.svg') ?>" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="<?= e($pageTitle) ?>" />
  <meta name="twitter:description" content="<?= e($pageDescription) ?>" />
  <meta name="twitter:image" content="<?= e($baseUrl . '/public/logo.svg') ?>" />
  <link rel="icon" type="image/svg+xml" href="/public/favicon.svg" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600;700&family=JetBrains+Mono:wght@400;500&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="/assets/css/style.css" />
  <script>
    (function () {
      try {
        var t = localStorage.getItem('astrobirthchart_theme');
        if (t) document.documentElement.setAttribute('data-theme', t);
      } catch (e) {}
    })();
  </script>
  <?php if (!empty($pageJsonLd)): ?>
    <script type="application/ld+json"><?= json_encode($pageJsonLd, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE) ?></script>
  <?php endif; ?>
</head>
<body>
<header class="site-header no-print">
  <div class="container header-inner">
    <a href="/" class="brand-link" aria-label="AstroBirthChart Home">
      <svg class="brand-crest" width="36" height="36" viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="hdr-ring" x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="var(--accent-gold, #D9B76E)" />
            <stop offset="50%" stop-color="var(--accent-lavender, #B8A5FF)" />
            <stop offset="100%" stop-color="var(--accent-gold, #D9B76E)" />
          </linearGradient>
          <linearGradient id="hdr-star" x1="18" y1="14" x2="46" y2="50" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="var(--accent-gold-hover, #E8CA87)" />
            <stop offset="55%" stop-color="var(--accent-gold, #D9B76E)" />
            <stop offset="100%" stop-color="var(--accent-lavender, #B8A5FF)" />
          </linearGradient>
        </defs>
        <circle cx="32" cy="32" r="27.5" stroke="url(#hdr-ring)" stroke-width="1.5" />
        <circle cx="32" cy="32" r="19.5" stroke="var(--accent-lavender, #B8A5FF)" stroke-opacity="0.45" stroke-width="1.05" />
        <line x1="32" y1="5.5" x2="32" y2="10.2" stroke="var(--accent-gold, #D9B76E)" stroke-width="1.6" stroke-linecap="round" />
        <line x1="58.5" y1="32" x2="53.8" y2="32" stroke="var(--accent-gold, #D9B76E)" stroke-width="1.6" stroke-linecap="round" />
        <line x1="32" y1="58.5" x2="32" y2="53.8" stroke="var(--accent-gold, #D9B76E)" stroke-width="1.6" stroke-linecap="round" />
        <line x1="5.5" y1="32" x2="10.2" y2="32" stroke="var(--accent-gold, #D9B76E)" stroke-width="1.6" stroke-linecap="round" />
        <path d="M21.2 13.8 C18.5 15.4 17.6 18.9 19.3 21.5 C20.6 23.4 22.8 24.3 25 23.9 C23.1 23.5 21.6 22.1 21.1 20.1 C20.5 17.8 21.4 15.4 23.2 14.1 C22.5 13.8 21.8 13.7 21.2 13.8 Z" fill="var(--accent-lavender, #B8A5FF)" />
        <circle cx="46.2" cy="18.2" r="2.1" fill="var(--accent-gold, #D9B76E)" />
        <path d="M32 24.5 L34.6 29.4 L39.5 32 L34.6 34.6 L32 39.5 L29.4 34.6 L24.5 32 L29.4 29.4 Z" transform="rotate(45 32 32)" fill="var(--accent-lavender, #B8A5FF)" fill-opacity="0.72" />
        <path d="M32 14.5 L34.5 29.5 L49.5 32 L34.5 34.5 L32 49.5 L29.5 34.5 L14.5 32 L29.5 29.5 Z" fill="url(#hdr-star)" />
        <circle cx="32" cy="32" r="3.4" fill="var(--bg-midnight, #0B1020)" stroke="var(--text-white, #F5F3FF)" stroke-width="1.25" />
        <circle cx="32" cy="32" r="1.25" fill="var(--accent-gold, #D9B76E)" />
      </svg>
      <span class="brand-wordmark">
        <span class="brand-name">Astro<span class="text-gold">BirthChart</span></span>
        <span class="brand-sub">Natal Observatory</span>
      </span>
    </a>

    <nav class="primary-nav" aria-label="Primary Navigation">
      <a href="/" class="<?= $activeNav === 'home' ? 'active' : '' ?>">Home</a>
      <div style="position:relative;">
        <button id="phpToolsDropdownBtn" type="button" aria-expanded="false" aria-haspopup="menu" class="<?= $activeNav === 'tools' || $activeNav === 'calculator' ? 'active' : '' ?>" style="background:none;border:none;border-bottom:1px solid transparent;color:<?= ($activeNav === 'tools' || $activeNav === 'calculator') ? 'var(--accent-gold)' : 'var(--text-muted)' ?>;font:inherit;font-size:0.875rem;font-weight:500;cursor:pointer;padding:0 0 2px;white-space:nowrap;">
          Astro Tools &#9662;
        </button>
        <div id="phpToolsDropdownMenu" role="menu" style="display:none;position:absolute;left:0;top:100%;margin-top:0.65rem;width:270px;background:var(--bg-surface);border:1px solid var(--border-hairline);border-radius:0.75rem;padding:0.5rem;box-shadow:0 18px 40px rgba(0,0,0,0.45);z-index:60;">
          <a href="/birth-chart-calculator" role="menuitem" style="display:block;padding:0.5rem 0.65rem;border-radius:0.5rem;">Full Birth Chart Calculator</a>
          <a href="/moon-sign-calculator" role="menuitem" style="display:block;padding:0.5rem 0.65rem;border-radius:0.5rem;">Moon Sign &amp; Phase Calculator</a>
          <a href="/rising-sign-calculator" role="menuitem" style="display:block;padding:0.5rem 0.65rem;border-radius:0.5rem;">Rising Sign Calculator</a>
          <a href="/synastry-compatibility" role="menuitem" style="display:block;padding:0.5rem 0.65rem;border-radius:0.5rem;">Synastry Compatibility</a>
          <a href="/stellium-calculator" role="menuitem" style="display:block;padding:0.5rem 0.65rem;border-radius:0.5rem;">Stellium &amp; Dominant Finder</a>
          <a href="/planetary-transits" role="menuitem" style="display:block;padding:0.5rem 0.65rem;border-radius:0.5rem;">Live Planetary Transits</a>
        </div>
      </div>
      <a href="/zodiac-signs" class="<?= $activeNav === 'signs' ? 'active' : '' ?>">Zodiac Signs</a>
      <a href="/planetary-placements" class="<?= $activeNav === 'planets' ? 'active' : '' ?>">Planets</a>
      <a href="/astrology-houses" class="<?= $activeNav === 'houses' ? 'active' : '' ?>">Houses</a>
      <a href="/about" class="<?= $activeNav === 'about' ? 'active' : '' ?>">About</a>
    </nav>

    <div style="display:flex;align-items:center;gap:0.65rem;">
      <label for="php-theme-select" style="position:absolute;left:-9999px;">Choose visual theme</label>
      <select id="php-theme-select" class="form-select" style="width:auto;padding:0.45rem 0.7rem;font-size:0.78rem;" aria-label="Website Theme">
        <option value="midnight">Theme: Midnight Navy</option>
        <option value="parchment">Theme: Celestial Parchment</option>
        <option value="obsidian">Theme: Obsidian Starlight</option>
        <option value="amethyst">Theme: Twilight Amethyst</option>
        <option value="sage">Theme: Astral Forest</option>
      </select>
      <a href="/birth-chart-calculator" class="btn-primary">Create My Birth Chart</a>
      <button id="mobileMenuBtn" type="button" class="mobile-menu-btn" aria-expanded="false" aria-controls="mobileNavDrawer" aria-label="Toggle menu">☰</button>
    </div>
  </div>

  <nav id="mobileNavDrawer" class="mobile-drawer" aria-label="Mobile Navigation">
    <a href="/">Home</a>
    <a href="/birth-chart-calculator">Full Birth Chart Calculator</a>
    <a href="/moon-sign-calculator">Moon Sign Calculator</a>
    <a href="/rising-sign-calculator">Rising Sign Calculator</a>
    <a href="/synastry-compatibility">Synastry Compatibility</a>
    <a href="/stellium-calculator">Stellium Finder</a>
    <a href="/planetary-transits">Live Planetary Transits</a>
    <a href="/zodiac-signs">Zodiac Signs</a>
    <a href="/planetary-placements">Planets</a>
    <a href="/astrology-houses">Houses</a>
    <a href="/planetary-aspects">Aspects Guide</a>
    <a href="/about">About</a>
    <a href="/contact">Contact</a>
  </nav>
</header>
<main style="flex:1;">
