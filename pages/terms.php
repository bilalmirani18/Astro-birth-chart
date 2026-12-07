<?php
declare(strict_types=1);
require_once __DIR__ . '/../includes/functions.php';

$pageTitle = 'Terms of Use — AstroBirthChart';
$pageDescription = 'Terms of Use and astrological disclaimer for AstroBirthChart.';
$pageCanonicalPath = '/terms';
$activeNav = '';
$pageJsonLd = make_breadcrumb_jsonld('Terms of Use', '/terms');

require __DIR__ . '/../includes/header.php';
?>
<div class="container" style="padding:3rem 1.25rem;max-width:820px;">
  <nav aria-label="Breadcrumb" class="muted" style="font-size:0.75rem;margin-bottom:1.5rem;">
    <a href="/">Home</a> / <span style="color:#F5F3FF;">Terms of Use</span>
  </nav>
  <h1 style="font-size:2.75rem;margin-bottom:1rem;">Terms of Use</h1>
  <div class="card muted" style="font-size:0.92rem;">
    <p>AstroBirthChart is provided free of charge for personal reflection, astronomical curiosity, and educational use. Interpretations are not a substitute for professional medical, legal, psychological, or financial advice.</p>
  </div>
</div>
<?php require __DIR__ . '/../includes/footer.php'; ?>
