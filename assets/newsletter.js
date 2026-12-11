// ToiletBuyGuide — own newsletter system (no external email service).
// The form POSTs to the site's own Cloudflare Pages Function at
// /subscribe, which validates the address and stores it in Cloudflare
// KV (binding: SUBSCRIBERS). See README.md "Newsletter (own system)".
// Until the KV binding is set up in the Cloudflare dashboard, the
// function answers 503 and the form shows that message — a signup is
// never silently dropped.
document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('.newsletter-form').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var msg = form.querySelector('.newsletter-msg');
      var emailInput = form.querySelector('input[type="email"]');
      var nameInput = form.querySelector('input[name="name"]');
      var honeypot = form.querySelector('input[name="website"]');
      var button = form.querySelector('button[type="submit"]');
      var email = emailInput ? emailInput.value.trim() : '';

      if (!email || email.indexOf('@') < 1 || email.indexOf('.') < 0) {
        msg.textContent = 'Please enter a valid email address.';
        return;
      }

      button.disabled = true;
      button.textContent = 'Subscribing…';
      msg.textContent = '';

      fetch('/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: nameInput ? nameInput.value.trim() : '',
          email: email,
          website: honeypot ? honeypot.value : '',
          source: window.location.pathname || 'website'
        })
      })
        .then(function (res) { return res.json().then(function (d) { return { status: res.status, data: d }; }); })
        .then(function (result) {
          msg.textContent = result.data.message || result.data.error || 'Something went wrong.';
          if (result.data.ok) {
            form.querySelectorAll('input').forEach(function (el) { el.value = ''; el.disabled = true; });
            button.textContent = 'Subscribed ✓';
          } else {
            button.disabled = false;
            button.textContent = 'Subscribe';
          }
        })
        .catch(function () {
          msg.textContent = 'Could not reach the newsletter service. Please try again later.';
          button.disabled = false;
          button.textContent = 'Subscribe';
        });
    });
  });
});
