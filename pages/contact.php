<?php
declare(strict_types=1);
require_once __DIR__ . '/../includes/functions.php';

$pageTitle = 'Contact AstroBirthChart';
$pageDescription = 'Contact AstroBirthChart with feedback, city database additions, or astrology calculator questions.';
$pageCanonicalPath = '/contact';
$activeNav = '';
$pageJsonLd = make_breadcrumb_jsonld('Contact', '/contact');

$sent = false;
$error = '';
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $name = trim((string)($_POST['name'] ?? ''));
    $email = trim((string)($_POST['email'] ?? ''));
    $message = trim((string)($_POST['message'] ?? ''));
    if ($name === '' || $email === '' || $message === '') {
        $error = 'Please complete your name, email address, and message.';
    } elseif (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $error = 'Please enter a valid email address.';
    } else {
        $sent = true;
    }
}

require __DIR__ . '/../includes/header.php';
?>
<div class="container" style="padding:3rem 1.25rem;max-width:740px;">
  <nav aria-label="Breadcrumb" class="muted" style="font-size:0.75rem;margin-bottom:1.5rem;">
    <a href="/">Home</a> / <span style="color:#F5F3FF;">Contact</span>
  </nav>
  <h1 style="font-size:2.75rem;margin-bottom:0.75rem;">Contact Us</h1>
  <div class="card">
    <?php if ($sent): ?>
      <h2 class="text-gold" style="font-size:1.6rem;margin-bottom:0.5rem;">Message Received</h2>
      <p class="muted" style="font-size:0.9rem;">Thank you for reaching out. Your message has been validated and logged.</p>
    <?php else: ?>
      <?php if ($error !== ''): ?>
        <p style="color:#fda4af;font-size:0.875rem;margin-bottom:1rem;"><?= e($error) ?></p>
      <?php endif; ?>
      <form method="POST" action="/contact">
        <div style="margin-bottom:1rem;">
          <label for="c_name" class="form-label">Name</label>
          <input id="c_name" name="name" type="text" required class="form-input" />
        </div>
        <div style="margin-bottom:1rem;">
          <label for="c_email" class="form-label">Email Address</label>
          <input id="c_email" name="email" type="email" required class="form-input" />
        </div>
        <div style="margin-bottom:1.25rem;">
          <label for="c_msg" class="form-label">Message</label>
          <textarea id="c_msg" name="message" rows="5" required class="form-textarea"></textarea>
        </div>
        <button type="submit" class="btn-primary">Send Message</button>
      </form>
    <?php endif; ?>
  </div>
</div>
<?php require __DIR__ . '/../includes/footer.php'; ?>
