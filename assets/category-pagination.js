/* Category pagination — ToiletBuyGuide
   Shows 4 posts per page (2 per row x 2 rows) in .cat-grid, with Prev / Next.
   Hides itself when a category has 4 or fewer posts.
   Usage: <div class="cat-grid" data-per-page="4"> ...cards... </div>
          <nav class="cat-pagination"><button class="cat-page-prev">← Prev</button><span class="cat-page-info"></span><button class="cat-page-next">Next →</button></nav> */
(function () {
  var grid = document.querySelector('.cat-grid');
  var nav = document.querySelector('.cat-pagination');
  if (!grid || !nav) return;
  var cards = Array.prototype.slice.call(grid.querySelectorAll('.cat-card'));
  var per = parseInt(grid.getAttribute('data-per-page'), 10) || 4;
  if (cards.length <= per) { nav.style.display = 'none'; return; }
  var pages = Math.ceil(cards.length / per);
  var page = 1;
  var prev = nav.querySelector('.cat-page-prev');
  var next = nav.querySelector('.cat-page-next');
  var info = nav.querySelector('.cat-page-info');
  function render() {
    cards.forEach(function (c, i) {
      c.classList.toggle('cat-hidden', i < (page - 1) * per || i >= page * per);
    });
    info.textContent = 'Page ' + page + ' of ' + pages;
    prev.disabled = page === 1;
    next.disabled = page === pages;
  }
  prev.addEventListener('click', function () { if (page > 1) { page--; render(); } });
  next.addEventListener('click', function () { if (page < pages) { page++; render(); } });
  render();
})();
