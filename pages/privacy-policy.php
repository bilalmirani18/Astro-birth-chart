<?php
declare(strict_types=1);
require_once __DIR__ . '/../includes/functions.php';

$pageTitle = 'Privacy Policy — AstroBirthChart';
$pageDescription = 'Privacy policy explaining transient session processing and zero permanent storage of personal birth data on AstroBirthChart.';
$pageCanonicalPath = '/privacy-policy';
$activeNav = '';
$pageJsonLd = make_breadcrumb_jsonld('Privacy Policy', '/privacy-policy');

require __DIR__ . '/../includes/header.php';
?>
<div class="container" style="padding:3rem 1.25rem;max-width:820px;">
  <nav aria-label="Breadcrumb" class="muted" style="font-size:0.75rem;margin-bottom:1.5rem;">
    <a href="/">Home</a> / <span style="color:#F5F3FF;">Privacy Policy</span>
  </nav>
  <h1 style="font-size:2.75rem;margin-bottom:1rem;">Privacy Policy</h1>
  <div class="card muted" style="font-size:0.92rem;">
    <p>AstroBirthChart processes your birth date, time, and birthplace transiently in session memory solely to compute planetary placements and render your natal chart. No account registration is required, and no personal birth records are permanently stored or sold.</p>
  </div>
</div>
<?php require __DIR__ . '/../includes/footer.php'; ?>
