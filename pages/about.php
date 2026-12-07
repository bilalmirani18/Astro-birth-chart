<?php
declare(strict_types=1);
require_once __DIR__ . '/../includes/functions.php';

$pageTitle = 'About AstroBirthChart — Calculation Methodology';
$pageDescription = 'Learn how AstroBirthChart computes accurate natal birth charts using astronomical orbital elements, historical IANA timezones, and Tropical or Sidereal zodiacs.';
$pageCanonicalPath = '/about';
$activeNav = 'about';
$pageJsonLd = make_breadcrumb_jsonld('About', '/about');

require __DIR__ . '/../includes/header.php';
?>
<div class="container" style="padding:3rem 1.25rem;max-width:860px;">
  <nav aria-label="Breadcrumb" class="muted" style="font-size:0.75rem;margin-bottom:1.5rem;">
    <a href="/">Home</a> / <span style="color:#F5F3FF;">About</span>
  </nav>
  <h1 style="font-size:2.75rem;margin-bottom:1rem;">About AstroBirthChart</h1>
  <div class="card" style="margin-bottom:1.5rem;">
    <h2 style="font-size:1.6rem;margin-bottom:0.5rem;" class="text-gold">Astronomical Ephemeris Engine</h2>
    <p class="muted" style="font-size:0.92rem;">AstroBirthChart computes planetary longitudes, retrograde velocities, sidereal time, Ascendant, Midheaven, and houses directly from documented orbital mechanics and PHP IANA timezone transitions—requiring zero paid APIs or third-party trackers.</p>
  </div>
  <div class="card">
    <h2 style="font-size:1.6rem;margin-bottom:0.5rem;" class="text-lavender">Privacy-First Design</h2>
    <p class="muted" style="font-size:0.92rem;">Charts are processed transiently in your active session without account sign-ups or permanent personal databases.</p>
  </div>
</div>
<?php require __DIR__ . '/../includes/footer.php'; ?>
