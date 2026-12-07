<?php
declare(strict_types=1);
require_once __DIR__ . '/includes/functions.php';

http_response_code(404);
header('X-Robots-Tag: noindex, follow');

$pageTitle = 'Page Not Found (404) — AstroBirthChart';
$pageDescription = 'The requested page could not be found on AstroBirthChart.';
$pageCanonicalPath = '/404';
$robotsMeta = 'noindex, follow';

require __DIR__ . '/includes/header.php';
?>
<div class="container" style="padding:5rem 1.25rem;text-align:center;max-width:720px;">
  <p class="text-gold font-mono-tabular" style="font-size:0.9rem;">404</p>
  <h1 style="font-size:3rem;margin:0.5rem 0 1rem;">Page Not Found</h1>
  <p class="muted" style="margin-bottom:2rem;">
    The page you are looking for may have moved or does not exist. Return to the homepage or launch the free Birth Chart Calculator.
  </p>
  <div style="display:flex;justify-content:center;gap:1rem;flex-wrap:wrap;">
    <a href="/" class="btn-secondary">Go to Homepage</a>
    <a href="/birth-chart-calculator" class="btn-primary">Open Birth Chart Calculator</a>
  </div>
</div>
<?php require __DIR__ . '/includes/footer.php'; ?>
