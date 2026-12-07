<?php
declare(strict_types=1);
require_once __DIR__ . '/includes/functions.php';

header('Content-Type: text/plain; charset=UTF-8');
$base = rtrim(get_site_base_url(), '/');
?>
User-agent: *
Allow: /
Disallow: /results

Sitemap: <?= $base ?>/sitemap.xml
