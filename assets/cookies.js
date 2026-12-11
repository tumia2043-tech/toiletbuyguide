// ToiletBuyGuide — lightweight cookie consent (no plugin).
// Remembers Accept/Decline in localStorage; banner stays hidden afterwards.
(function () {
  var KEY = 'tbg-cookie-consent';
  var banner = document.getElementById('cookie-banner');
  if (!banner) return;
  try {
    if (localStorage.getItem(KEY)) { banner.style.display = 'none'; return; }
  } catch (e) { /* private mode: show banner every visit */ }
  banner.style.display = 'flex';
  banner.querySelectorAll('[data-consent]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      try { localStorage.setItem(KEY, btn.getAttribute('data-consent')); } catch (e) {}
      banner.style.display = 'none';
    });
  });
})();
