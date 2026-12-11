// ToiletBuyGuide — Toilet Assistant chat widget (client-side only, no backend,
// no API key, no external calls). Answers come ONLY from assets/assistant-data.js,
// which is built from the site's own published pages. If nothing matches, the
// assistant says the information is not available on ToiletBuyGuide yet and
// suggests the closest related articles instead of inventing an answer.
// No name, email or personal data is collected — the chat runs entirely in
// the visitor's browser and nothing is sent anywhere.
(function () {
  var DATA = (typeof window !== "undefined" && window.TBG_ASSISTANT) || null;
  if (!DATA) return;

  // --- URL prefix: pages in categories/ and samples/ need "../" ---
  function prefix() {
    try {
      var p = window.location.pathname || "";
      if (p.indexOf("/categories/") !== -1 || p.indexOf("/samples/") !== -1) return "../";
    } catch (e) {}
    return "";
  }
  function resolve(url) { return prefix() + url; }

  // --- Matching (keyword/topic matching, no AI model) ---
  function norm(s) {
    return (s || "").toLowerCase().replace(/[^a-z0-9$% ]+/g, " ").replace(/\s+/g, " ").trim();
  }
  function tokens(s) { return norm(s).split(" ").filter(function (t) { return t.length > 1; }); }

  // Scoring: a whole keyword PHRASE found in the question counts most (+5).
  // Single words only count when they are meaningful (4+ letters) and match
  // as whole words — short/generic words ("is", "the", "best", "toilet") must
  // never trigger an answer on their own, or unrelated questions would match.
  function scoreEntry(query, keywords, extraText) {
    var q = " " + norm(query) + " ";
    var score = 0;
    keywords.forEach(function (kw) {
      var k = norm(kw);
      if (k && q.indexOf(" " + k + " ") !== -1) score += 5;
    });
    var hay = " " + norm((extraText || "") + " " + keywords.join(" ")) + " ";
    var seen = {};
    tokens(query).forEach(function (t) {
      if (t.length < 4 || seen[t]) return;
      seen[t] = true;
      if (hay.indexOf(" " + t + " ") !== -1) score += 1;
    });
    return score;
  }

  function findArticle(id) {
    for (var i = 0; i < DATA.articles.length; i++) if (DATA.articles[i].id === id) return DATA.articles[i];
    return null;
  }
  function findPage(id) { return DATA.pages[id] || null; }
  function linkTarget(id) {
    var a = findArticle(id); if (a) return { title: a.title, url: a.url, category: a.category };
    var p = findPage(id); if (p) return { title: p.title, url: p.url, category: "" };
    return null;
  }

  function match(query) {
    var bestFaq = null, bestFaqScore = 0;
    DATA.faqs.forEach(function (f) {
      var s = scoreEntry(query, f.keywords, f.answer);
      if (s > bestFaqScore) { bestFaqScore = s; bestFaq = f; }
    });
    var scored = DATA.articles.map(function (a) {
      return { a: a, s: scoreEntry(query, a.keywords, a.title + " " + a.excerpt + " " + a.facts.join(" ")) };
    }).sort(function (x, y) { return y.s - x.s; });

    if (bestFaq && bestFaqScore >= 5) {
      return { type: "faq", faq: bestFaq, related: scored.slice(0, 2) };
    }
    if (scored.length && scored[0].s >= 5) {
      return { type: "articles", articles: scored.slice(0, 3).map(function (x) { return x.a; }) };
    }
    // Fallback: do not invent — say so and suggest the closest guides.
    var fallback = scored[0] && scored[0].s >= 1
      ? scored.slice(0, 3).map(function (x) { return x.a; })
      : [findArticle("slim-bidet-under-300"), findArticle("choose-bidet-size"), findArticle("measure-elongated")];
    return { type: "fallback", articles: fallback.filter(Boolean) };
  }

  function esc(s) {
    return (s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function linksHtml(ids) {
    var out = "";
    (ids || []).forEach(function (id) {
      var t = linkTarget(id);
      if (t) out += '<a class="tbg-msg-link" href="' + esc(resolve(t.url)) + '">' + esc(t.title) + (t.category ? " — " + esc(t.category) : "") + "</a>";
    });
    return out;
  }
  function articlesHtml(articles) {
    var out = "";
    articles.forEach(function (a) {
      out += '<a class="tbg-msg-link" href="' + esc(resolve(a.url)) + '">' + esc(a.title) + " — " + esc(a.category) + "</a>";
    });
    return out;
  }

  function answerHtml(query) {
    var m = match(query);
    if (m.type === "faq") {
      var extra = "";
      // Suggest the linked articles plus the next-best matching article, if different.
      var ids = (m.faq.links || []).slice(0, 3);
      return "<p>" + esc(m.faq.answer) + "</p><p><strong>Read more:</strong></p>" + linksHtml(ids);
    }
    if (m.type === "articles") {
      return "<p>Here is what ToiletBuyGuide has on that:</p>" + articlesHtml(m.articles);
    }
    return "<p>" + esc(DATA.fallback) + "</p>" + articlesHtml(m.articles);
  }

  // Expose the matcher for testing and for the homepage button.
  window.TBG_matchAssistant = match;
  window.TBG_assistantAnswer = answerHtml;

  // --- UI (built by JS so every page gets the same widget) ---
  if (typeof document === "undefined" || !document.addEventListener) return;

  var ICON = '<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path fill="currentColor" d="M12 2a7 7 0 0 0-7 7c0 2.4 1.2 4.2 2.6 5.4V19a2 2 0 0 0 2 2h4.8a2 2 0 0 0 2-2v-4.6C17.8 13.2 19 11.4 19 9a7 7 0 0 0-7-7zm-3.2 8.2c-.7 0-1.2-.5-1.2-1.2S8.1 7.8 8.8 7.8s1.2.5 1.2 1.2-.5 1.2-1.2 1.2zm6.4 0c-.7 0-1.2-.5-1.2-1.2s.5-1.2 1.2-1.2 1.2.5 1.2 1.2-.5 1.2-1.2 1.2zM9 17.5h6v1.5H9v-1.5z"/></svg>';

  function build() {
    if (document.getElementById("tbg-assistant")) return;
    var root = document.createElement("div");
    root.className = "tbg-assistant";
    root.id = "tbg-assistant";
    root.innerHTML =
      '<button class="tbg-assistant-btn" type="button" aria-label="Open Toilet Assistant chat" aria-expanded="false">' + ICON + '<span class="tbg-assistant-btn-label">Ask us</span></button>' +
      '<div class="tbg-chat" id="tbg-chat" role="dialog" aria-label="Toilet Assistant chat" hidden>' +
        '<div class="tbg-chat-header"><span class="tbg-chat-avatar" aria-hidden="true">' + ICON + '</span><div><strong>Toilet Assistant</strong><small>Answers from ToiletBuyGuide guides</small></div>' +
        '<button class="tbg-chat-close" type="button" aria-label="Close chat">✕</button></div>' +
        '<div class="tbg-chat-body" id="tbg-chat-body" aria-live="polite"></div>' +
        '<div class="tbg-chat-chips" id="tbg-chat-chips"></div>' +
        '<form class="tbg-chat-form" id="tbg-chat-form"><label class="visually-hidden" for="tbg-chat-input">Ask about toilets or bidet seats</label>' +
        '<input id="tbg-chat-input" type="text" placeholder="Ask about toilets or bidet seats…" autocomplete="off">' +
        '<button type="submit" aria-label="Send message">➤</button></form>' +
      '</div>';
    document.body.appendChild(root);

    var btn = root.querySelector(".tbg-assistant-btn");
    var panel = root.querySelector("#tbg-chat");
    var body = root.querySelector("#tbg-chat-body");
    var chips = root.querySelector("#tbg-chat-chips");
    var form = root.querySelector("#tbg-chat-form");
    var input = root.querySelector("#tbg-chat-input");
    var greeted = false;

    function addMsg(html, who) {
      var d = document.createElement("div");
      d.className = "tbg-msg tbg-msg-" + who;
      d.innerHTML = html;
      body.appendChild(d);
      body.scrollTop = body.scrollHeight;
      return d;
    }
    function greet() {
      if (greeted) return; greeted = true;
      addMsg("<p>Hi! I&rsquo;m the ToiletBuyGuide assistant. I answer using only the guides published on this site — bidet seat size and measuring, the best slim bidet seats under $300, camping toilets, waste disposal, and how we review products.</p><p>I don&rsquo;t collect your name, email or any personal data — this chat runs entirely in your browser.</p>", "assistant");
      (DATA.suggestedQuestions || []).forEach(function (q) {
        var c = document.createElement("button");
        c.type = "button"; c.className = "tbg-chip"; c.textContent = q;
        c.addEventListener("click", function () { ask(q); });
        chips.appendChild(c);
      });
    }
    function open() {
      panel.hidden = false; btn.setAttribute("aria-expanded", "true");
      greet(); input.focus();
    }
    function close() { panel.hidden = true; btn.setAttribute("aria-expanded", "false"); }
    function ask(q) {
      q = (q || "").trim(); if (!q) return;
      addMsg("<p>" + esc(q) + "</p>", "user");
      input.value = "";
      var typing = addMsg("<p><em>Typing…</em></p>", "assistant");
      setTimeout(function () {
        typing.innerHTML = answerHtml(q);
        body.scrollTop = body.scrollHeight;
      }, 450);
    }
    // Keep the floating button clear of the cookie banner while it is visible.
    function adjustForBanner() {
      var b = document.getElementById("cookie-banner");
      var visible = false;
      try { visible = !!b && window.getComputedStyle(b).display !== "none"; } catch (e) {}
      root.classList.toggle("tbg-banner-visible", visible);
    }
    adjustForBanner();
    document.addEventListener("click", function (e) {
      var t = e.target && e.target.closest ? e.target.closest("[data-consent]") : null;
      if (t) setTimeout(adjustForBanner, 50);
    });
    window.TBG_openAssistant = function () { open(); };

    btn.addEventListener("click", function () { panel.hidden ? open() : close(); });
    root.querySelector(".tbg-chat-close").addEventListener("click", close);
    form.addEventListener("submit", function (e) { e.preventDefault(); ask(input.value); });
    document.addEventListener("click", function (e) {
      var t = e.target && e.target.closest ? e.target.closest("[data-open-assistant]") : null;
      if (t) { e.preventDefault(); open(); }
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", build);
  else build();
})();
