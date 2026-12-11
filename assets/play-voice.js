// ToiletBuyGuide — Play Voice (browser SpeechSynthesis, no plugin, no API key).
// Reads the article text aloud. One control per page is enough: every
// Play Voice button on the page controls the same reading session.
(function () {
  var synth = window.speechSynthesis;
  var article = document.querySelector('main article');
  var buttons = document.querySelectorAll('.pv-btn');
  var stopBtns = document.querySelectorAll('.pv-stop');
  var chunks = [], idx = 0, playing = false, paused = false;
  function articleText() {
    if (!article) return '';
    var clone = article.cloneNode(true);
    clone.querySelectorAll('.play-voice, .share-box, .related-posts, script, style, figure').forEach(function (el) { el.remove(); });
    return clone.innerText.replace(/\s+/g, ' ').trim();
  }
  function makeChunks(text) {
    var parts = text.match(/[^.!?]+[.!?]+["')\]]*\s*/g) || [text];
    var out = [], cur = '';
    parts.forEach(function (p) { if ((cur + p).length > 220) { out.push(cur); cur = p; } else { cur += p; } });
    if (cur) out.push(cur);
    return out;
  }
  function speak(i) {
    if (i >= chunks.length) { stopAll(); return; }
    idx = i;
    var u = new SpeechSynthesisUtterance(chunks[i]);
    u.lang = 'en-US'; u.rate = 1;
    u.onend = function () { if (playing) speak(i + 1); };
    u.onerror = function () { stopAll(); };
    synth.speak(u);
  }
  function setLabel(t) { buttons.forEach(function (b) { b.textContent = t; }); }
  function start() {
    if (!synth) return;
    if (paused) { synth.resume(); paused = false; playing = true; setLabel('⏸ Pause voice'); return; }
    stopAll(true);
    chunks = makeChunks(articleText()); playing = true; paused = false;
    setLabel('⏸ Pause voice'); speak(0);
  }
  function stopAll(silent) {
    if (synth) synth.cancel();
    playing = false; paused = false; idx = 0;
    if (!silent) setLabel('▶ Play voice');
  }
  buttons.forEach(function (b) {
    b.addEventListener('click', function () {
      if (playing && !paused) { synth.pause(); paused = true; setLabel('▶ Resume voice'); }
      else { start(); }
    });
  });
  stopBtns.forEach(function (b) { b.addEventListener('click', stopAll); });
})();
