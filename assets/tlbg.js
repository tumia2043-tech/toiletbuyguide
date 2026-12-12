// ToiletBuyGuide admin dashboard (/tlbg) — static, noindex.
// Data below is refreshed by Muse on each deploy. Actions marked here are
// stored in localStorage only; they change nothing on the live site until
// the user copies the instruction list to Muse, who applies + deploys.
(function () {
  "use strict";

  var DATA_AS_OF = "2026-12-13";

  var POSTS = [
    // ---- Published (13, live since 2026-12-12 deploy v569530b3) ----
    { slug: "best-compact-toilet-for-small-bathroom-with-low-water-usage", title: "Best Compact Toilet for Small Bathroom with Low Water Usage", category: "Best Toilets", type: "Best / Roundup", words: 6685, status: "published", date: "2026-12-12", image: "assets/thumbs/best-compact-toilet-for-small-bathroom-with-low-water-usage-featured.jpg" },
    { slug: "best-soft-close-elongated-toilet-seat-that-wont-loosen", title: "Best Soft Close Elongated Toilet Seat That Wont Loosen", category: "Toilet Seats", type: "Best / Roundup", words: 5839, status: "published", date: "2026-12-12", image: "assets/thumbs/best-soft-close-elongated-toilet-seat-that-wont-loosen-featured.jpg" },
    { slug: "best-slim-elongated-bidet-seat-for-small-bathrooms-under-300", title: "Best Slim Elongated Bidet Seat for Small Bathrooms Under $300", category: "Bidet Seats", type: "Best / Roundup", words: 4394, status: "published", date: "2026-12-12", image: "assets/thumbs/best-slim-elongated-bidet-seat-for-small-bathrooms-under-300-featured.jpg" },
    { slug: "best-portable-camping-toilet-for-car-camping", title: "Best Portable Camping Toilet for Car Camping", category: "Folding Camping Toilets", type: "Best / Roundup", words: 4146, status: "published", date: "2026-12-12", image: "assets/thumbs/best-portable-camping-toilet-for-car-camping-featured.jpg" },
    { slug: "best-portable-toilet-for-compact-suv-storage", title: "Best Portable Toilet for Compact SUV Storage", category: "Folding Camping Toilets", type: "Best / Roundup", words: 4125, status: "published", date: "2026-12-12", image: "assets/thumbs/best-portable-toilet-for-compact-suv-storage-featured.jpg" },
    { slug: "best-privacy-tent-for-camping-toilet", title: "Best Privacy Tent for Camping Toilet", category: "Privacy Tents & Shower Tents", type: "Best / Roundup", words: 4116, status: "published", date: "2026-12-12", image: "assets/thumbs/best-privacy-tent-for-camping-toilet-featured.jpg" },
    { slug: "best-bathroom-accessories-for-small-bathroom-without-drilling", title: "Best Bathroom Accessories for Small Bathroom Without Drilling", category: "Bathroom Accessories", type: "Best / Roundup", words: 3044, status: "published", date: "2026-12-12", image: "assets/thumbs/best-bathroom-accessories-for-small-bathroom-without-drilling-featured.jpg" },
    { slug: "best-toilet-bowl-cleaner-for-hard-water-stains-and-rust-rings", title: "Best Toilet Bowl Cleaner for Hard Water Stains and Rust Rings", category: "Toilet Cleaners", type: "Best / Roundup", words: 2994, status: "published", date: "2026-12-12", image: "assets/thumbs/best-toilet-bowl-cleaner-for-hard-water-stains-and-rust-rings-featured.jpg" },
    { slug: "how-to-choose-bidet-seat-size-for-elongated-toilet", title: "How to Choose Bidet Seat Size for Elongated Toilet", category: "Buying Guides", type: "Info / Guide", words: 3021, status: "published", date: "2026-12-12", image: "assets/thumbs/how-to-choose-bidet-seat-size-for-elongated-toilet-featured.jpg" },
    { slug: "how-to-measure-elongated-toilet-seat-for-bidet-installation", title: "How to Measure Elongated Toilet Seat for Bidet Installation", category: "Buying Guides", type: "Info / Guide", words: 3039, status: "published", date: "2026-12-12", image: "assets/thumbs/how-to-measure-elongated-toilet-seat-for-bidet-installation-featured.jpg" },
    { slug: "car-camping-bathroom-setup-for-beginners", title: "Car Camping Bathroom Setup for Beginners", category: "Privacy Tents & Shower Tents", type: "Info / Guide", words: 3062, status: "published", date: "2026-12-12", image: "assets/thumbs/car-camping-bathroom-setup-for-beginners-featured.jpg" },
    { slug: "folding-vs-cassette-camping-toilet", title: "Folding vs Cassette Camping Toilet: Which Should You Buy?", category: "Cassette Portable Toilets", type: "Comparison", words: 2086, status: "published", date: "2026-12-12", image: "assets/thumbs/folding-vs-cassette-camping-toilet-featured.jpg" },
    { slug: "how-to-dispose-of-camping-toilet-waste-safely", title: "How to Dispose of Camping Toilet Waste Safely", category: "Toilet Accessories, Cleaning & Disposal", type: "Info / Guide", words: 3093, status: "published", date: "2026-12-12", image: "assets/thumbs/how-to-dispose-of-camping-toilet-waste-safely-featured.jpg" },
    // ---- Scheduled: 14-day plan (13-26 Dec 2026), not yet written ----
    { slug: "best-one-piece-toilet-for-easy-cleaning", title: "Best One-Piece Toilet for Easy Cleaning (Day 1 plan)", category: "Best Toilets", type: "Best / Roundup", words: 0, status: "scheduled", date: "2026-12-13", image: "" },
    { slug: "best-bidet-attachment-for-renters-without-electricity", title: "Best Bidet Attachment for Renters Without Electricity (Day 2 plan)", category: "Bidet Seats", type: "Best / Roundup", words: 0, status: "scheduled", date: "2026-12-14", image: "" },
    { slug: "how-to-install-a-bidet-attachment-without-a-plumber", title: "How to Install a Bidet Attachment Without a Plumber (Day 3 plan)", category: "Buying Guides", type: "Info / Guide", words: 0, status: "scheduled", date: "2026-12-15", image: "" },
    { slug: "best-raised-toilet-seat-for-seniors-with-handles", title: "Best Raised Toilet Seat for Seniors with Handles (Day 4 plan)", category: "Toilet Seats", type: "Best / Roundup", words: 0, status: "scheduled", date: "2026-12-16", image: "" },
    { slug: "best-round-toilet-seat-that-wont-loosen", title: "Best Round Toilet Seat That Won't Loosen (Day 5 plan)", category: "Toilet Seats", type: "Best / Roundup", words: 0, status: "scheduled", date: "2026-12-17", image: "" },
    { slug: "why-a-toilet-seat-keeps-loosening-and-how-to-fix-it", title: "Why a Toilet Seat Keeps Loosening and How to Fix It (Day 6 plan)", category: "Buying Guides", type: "Info / Guide", words: 0, status: "scheduled", date: "2026-12-18", image: "" },
    { slug: "best-toilet-brush-and-holder-for-a-small-bathroom", title: "Best Toilet Brush and Holder for a Small Bathroom (Day 7 plan)", category: "Bathroom Accessories", type: "Best / Roundup", words: 0, status: "scheduled", date: "2026-12-19", image: "" },
    { slug: "best-septic-safe-toilet-bowl-cleaner", title: "Best Septic-Safe Toilet Bowl Cleaner (Day 8 plan)", category: "Toilet Cleaners", type: "Best / Roundup", words: 0, status: "scheduled", date: "2026-12-20", image: "" },
    { slug: "how-to-remove-a-black-ring-from-a-toilet-bowl", title: "How to Remove a Black Ring from a Toilet Bowl (Day 9 plan)", category: "Buying Guides", type: "Info / Guide", words: 0, status: "scheduled", date: "2026-12-21", image: "" },
    { slug: "best-over-the-toilet-storage-shelf-for-small-bathrooms", title: "Best Over-the-Toilet Storage Shelf for Small Bathrooms (Day 10 plan)", category: "Bathroom Accessories", type: "Best / Roundup", words: 0, status: "scheduled", date: "2026-12-22", image: "" },
    { slug: "best-bedside-commode-chair-for-elderly-at-home", title: "Best Bedside Commode Chair for Elderly at Home (Day 11 plan)", category: "Best Toilets", type: "Best / Roundup", words: 0, status: "scheduled", date: "2026-12-23", image: "" },
    { slug: "toilet-rough-in-size-10-inch-vs-12-inch", title: "Toilet Rough-In Size: 10 Inch vs 12 Inch Explained (Day 12 plan)", category: "Buying Guides", type: "Info / Guide", words: 0, status: "scheduled", date: "2026-12-24", image: "" },
    { slug: "best-comfort-height-toilet-for-seniors", title: "Best Comfort-Height Toilet for Seniors (Day 13 plan)", category: "Best Toilets", type: "Best / Roundup", words: 0, status: "scheduled", date: "2026-12-25", image: "" },
    { slug: "best-bidet-seat-for-a-round-toilet", title: "Best Bidet Seat for a Round Toilet (Day 14 plan)", category: "Bidet Seats", type: "Best / Roundup", words: 0, status: "scheduled", date: "2026-12-26", image: "" }
  ];

  var LS_USER = "tlbg_user", LS_HASH = "tlbg_pass_hash", LS_MARKS = "tlbg_marks";
  var filter = "all", editingSlug = null;

  function $(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function marks() {
    try { return JSON.parse(localStorage.getItem(LS_MARKS) || "{}"); } catch (e) { return {}; }
  }
  function saveMarks(m) { localStorage.setItem(LS_MARKS, JSON.stringify(m)); }

  function hashPass(pw) {
    if (window.crypto && crypto.subtle && crypto.subtle.digest) {
      return crypto.subtle.digest("SHA-256", new TextEncoder().encode("tlbg:" + pw)).then(function (buf) {
        return Array.prototype.map.call(new Uint8Array(buf), function (b) {
          return ("0" + b.toString(16)).slice(-2);
        }).join("");
      });
    }
    // Fallback for non-secure contexts (privacy screen only, not real security).
    var h1 = 0xdeadbeef, h2 = 0x41c6ce57, s = "tlbg:" + pw;
    for (var i = 0; i < s.length; i++) {
      var ch = s.charCodeAt(i);
      h1 = Math.imul(h1 ^ ch, 2654435761); h2 = Math.imul(h2 ^ ch, 1597334677);
    }
    return Promise.resolve("fb" + (h2 >>> 0).toString(16) + (h1 >>> 0).toString(16));
  }

  // ---------- Login ----------
  function setupLogin() {
    var hasPass = !!localStorage.getItem(LS_HASH);
    if (!hasPass) {
      $("loginSub").textContent = "First time — nijer username + password set koro";
      $("confirmRow").classList.remove("hidden");
      $("loginBtn").textContent = "Set Password & Enter";
      $("loginHint").textContent = "Password sudhu ei browser a hash hoye save thakbe. Onno device a gele sekhane abar set korte hobe.";
    } else {
      $("loginUser").value = localStorage.getItem(LS_USER) || "";
      $("loginHint").textContent = "Password bhule gele browser er site data clear korlei reset hobe.";
    }
    function attempt() {
      var user = $("loginUser").value.trim(), pw = $("loginPass").value;
      if (!user) { $("loginErr").textContent = "Username dao."; return; }
      if (!pw || pw.length < 4) { $("loginErr").textContent = "Password kompokkhe 4 character dao."; return; }
      if (!localStorage.getItem(LS_HASH)) {
        if (pw !== $("loginPass2").value) { $("loginErr").textContent = "Confirm password mile nai."; return; }
        hashPass(pw).then(function (h) {
          localStorage.setItem(LS_USER, user);
          localStorage.setItem(LS_HASH, h);
          enter(user);
        });
      } else {
        hashPass(pw).then(function (h) {
          if (h === localStorage.getItem(LS_HASH)) {
            localStorage.setItem(LS_USER, user);
            enter(user);
          } else {
            $("loginErr").textContent = "Password bhul. Abar try koro.";
          }
        });
      }
    }
    $("loginBtn").addEventListener("click", attempt);
    $("loginPass").addEventListener("keydown", function (e) { if (e.key === "Enter") attempt(); });
    $("loginPass2").addEventListener("keydown", function (e) { if (e.key === "Enter") attempt(); });
  }

  function enter(user) {
    $("loginView").classList.add("hidden");
    $("dashView").classList.remove("hidden");
    $("whoami").textContent = "Hello, " + user;
    $("dataAsOf").textContent = "Data as of " + DATA_AS_OF + " — prottek deploy a Muse ei list update kore.";
    buildCatFilter();
    render();
  }

  // ---------- Dashboard ----------
  function buildCatFilter() {
    var cats = {}, sel = $("catFilter");
    POSTS.forEach(function (p) { cats[p.category] = 1; });
    Object.keys(cats).sort().forEach(function (c) {
      var o = document.createElement("option"); o.value = c; o.textContent = c; sel.appendChild(o);
    });
  }

  function counts() {
    var pub = 0, sch = 0;
    POSTS.forEach(function (p) { if (p.status === "published") pub++; else sch++; });
    return { all: POSTS.length, published: pub, scheduled: sch };
  }

  function renderCounts() {
    var c = counts(), m = marks(), marked = Object.keys(m).length;
    function link(key, label, n) {
      return '<a data-filter="' + key + '" class="' + (filter === key ? "active" : "") + '">' +
        label + ' <span class="muted">(' + n + ')</span></a>';
    }
    $("countsRow").innerHTML =
      link("all", "All", c.all) + '<span class="sep">|</span>' +
      link("published", "Published", c.published) + '<span class="sep">|</span>' +
      link("scheduled", "Scheduled", c.scheduled) +
      (marked ? '<span class="sep">|</span><span class="badge b-edit">' + marked + ' mark save ase</span>' : "");
    Array.prototype.forEach.call($("countsRow").querySelectorAll("a[data-filter]"), function (a) {
      a.addEventListener("click", function () { filter = a.getAttribute("data-filter"); render(); });
    });
  }

  function badges(p, m) {
    var out = [];
    out.push(p.status === "published"
      ? '<span class="badge b-pub">Published</span>'
      : '<span class="badge b-sch">Scheduled</span>');
    if (m && m.del) out.push('<span class="badge b-del">Delete marked</span>');
    if (m && m.note) out.push('<span class="badge b-edit">Edit note saved</span>');
    if (m && m.date) out.push('<span class="badge b-date">Schedule: ' + esc(m.date) + "</span>");
    return out.join(" ");
  }

  function render() {
    renderCounts();
    var m = marks(), q = $("searchBox").value.trim().toLowerCase(), cat = $("catFilter").value;
    var rows = POSTS.filter(function (p) {
      if (filter !== "all" && p.status !== filter) return false;
      if (cat && p.category !== cat) return false;
      if (q && (p.title + " " + p.slug + " " + p.category).toLowerCase().indexOf(q) === -1) return false;
      return true;
    }).map(function (p) {
      var mk = m[p.slug] || {};
      var img = p.image
        ? '<img class="thumb" src="' + esc(p.image) + '" alt="" loading="lazy">'
        : '<span class="thumb"></span>';
      var preview = p.status === "published"
        ? ' <span>|</span> <a href="/' + esc(p.slug) + '" target="_blank" rel="noopener">Preview</a>' : "";
      return "<tr>" +
        '<td><input type="checkbox" class="rowcheck" value="' + esc(p.slug) + '"></td>' +
        "<td>" + img + "</td>" +
        '<td class="titlecell"><span class="t">' + esc(p.title) + "</span>" +
          '<div class="slug">/' + esc(p.slug) + "</div>" +
          '<div class="rowactions"><a data-act="edit" data-slug="' + esc(p.slug) + '">Edit</a> <span>|</span> ' +
          '<a class="del" data-act="delete" data-slug="' + esc(p.slug) + '">' + (mk.del ? "Undo delete" : "Delete") + "</a>" +
          preview + "</div></td>" +
        "<td>" + esc(p.category) + "</td>" +
        "<td>" + esc(p.type) + "</td>" +
        "<td>" + (p.words ? p.words.toLocaleString() : "—") + "</td>" +
        "<td>" + badges(p, mk) + "</td>" +
        "<td>" + esc(mk.date || p.date) + (p.status === "scheduled" ? '<div class="muted">planned</div>' : "") + "</td>" +
        "</tr>";
    }).join("");
    $("postRows").innerHTML = rows || '<tr><td colspan="8" class="muted">No posts found.</td></tr>';
    Array.prototype.forEach.call($("postRows").querySelectorAll("a[data-act]"), function (a) {
      a.addEventListener("click", function () {
        var slug = a.getAttribute("data-slug");
        if (a.getAttribute("data-act") === "edit") openEdit(slug);
        else toggleDelete(slug);
      });
    });
  }

  function findPost(slug) {
    for (var i = 0; i < POSTS.length; i++) if (POSTS[i].slug === slug) return POSTS[i];
    return null;
  }

  function toggleDelete(slug) {
    var m = marks(), p = findPost(slug);
    m[slug] = m[slug] || {};
    if (m[slug].del) { delete m[slug].del; }
    else {
      if (!confirm('"' + p.title + '"\n\nDelete mark korba? Live site ekhoni change hobe na — Muse ke instruction pathale tokhon delete hobe.')) return;
      m[slug].del = true;
    }
    if (!Object.keys(m[slug]).length) delete m[slug];
    saveMarks(m); render();
  }

  function openEdit(slug) {
    var p = findPost(slug), m = marks()[slug] || {};
    editingSlug = slug;
    $("editTitle").textContent = "Edit: " + p.title;
    $("editSlug").textContent = "/" + p.slug + " · " + p.category + " · " + p.status;
    $("editNote").value = m.note || "";
    $("editDate").value = m.date || (p.status === "scheduled" ? p.date : "");
    $("editPanel").classList.remove("hidden");
    $("editPanel").scrollIntoView({ behavior: "smooth", block: "center" });
    $("editNote").focus();
  }

  function saveEdit() {
    if (!editingSlug) return;
    var m = marks();
    m[editingSlug] = m[editingSlug] || {};
    var note = $("editNote").value.trim(), date = $("editDate").value;
    if (note) m[editingSlug].note = note; else delete m[editingSlug].note;
    if (date) m[editingSlug].date = date; else delete m[editingSlug].date;
    if (!Object.keys(m[editingSlug]).length) delete m[editingSlug];
    saveMarks(m);
    $("editPanel").classList.add("hidden");
    editingSlug = null;
    render();
  }

  function instructionText() {
    var m = marks(), lines = [];
    Object.keys(m).forEach(function (slug) {
      var p = findPost(slug), mk = m[slug], name = p ? p.title : slug;
      if (mk.del) lines.push("DELETE: " + name + " (/" + slug + ")");
      if (mk.note) lines.push("EDIT: " + name + " (/" + slug + ") — " + mk.note);
      if (mk.date) lines.push("SCHEDULE: " + name + " (/" + slug + ") — date: " + mk.date);
    });
    return lines;
  }

  function copyInstructions() {
    var lines = instructionText();
    if (!lines.length) {
      $("copyMsg").textContent = "Kono mark nai. Age Edit/Delete/Schedule mark koro, tarpor copy koro.";
      return;
    }
    var text = "ToiletBuyGuide dashboard instructions (" + DATA_AS_OF + " data):\n" + lines.join("\n");
    function done() { $("copyMsg").textContent = lines.length + " ta instruction copy hoise — Muse er chat a paste kore dao."; }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, function () { fallbackCopy(text); done(); });
    } else { fallbackCopy(text); done(); }
  }
  function fallbackCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
    document.body.appendChild(ta); ta.select();
    try { document.execCommand("copy"); } catch (e) {}
    document.body.removeChild(ta);
  }

  function wire() {
    $("logoutBtn").addEventListener("click", function () { location.reload(); });
    $("searchBox").addEventListener("input", render);
    $("catFilter").addEventListener("change", render);
    $("checkAll").addEventListener("change", function () {
      var on = $("checkAll").checked;
      Array.prototype.forEach.call(document.querySelectorAll(".rowcheck"), function (c) { c.checked = on; });
    });
    $("bulkApply").addEventListener("click", function () {
      var act = $("bulkAction").value;
      if (!act) return;
      var checked = Array.prototype.map.call(
        document.querySelectorAll(".rowcheck:checked"), function (c) { return c.value; });
      if (!checked.length) { alert("Age post select koro (checkbox)."); return; }
      var m = marks();
      if (act === "delete") {
        if (!confirm(checked.length + " ta post delete mark korba? Live site ekhoni change hobe na.")) return;
        checked.forEach(function (s) { m[s] = m[s] || {}; m[s].del = true; });
      } else if (act === "clear") {
        checked.forEach(function (s) { delete m[s]; });
      }
      saveMarks(m); render();
    });
    $("editSave").addEventListener("click", saveEdit);
    $("editCancel").addEventListener("click", function () {
      $("editPanel").classList.add("hidden"); editingSlug = null;
    });
    $("copyBtn").addEventListener("click", copyInstructions);
    $("clearMarksBtn").addEventListener("click", function () {
      if (!Object.keys(marks()).length) return;
      if (confirm("Sob mark muche felba?")) { saveMarks({}); render(); }
    });
    $("addNewBtn").addEventListener("click", function (e) {
      e.preventDefault();
      alert("Notun article Muse likhe publish kore. Chat a bolo: \"article lekho\" + keyword + category. Schedule plan dashboard er Scheduled list a dekhte parba.");
    });
  }

  wire();
  setupLogin();
})();
