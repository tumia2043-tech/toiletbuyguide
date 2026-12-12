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
    // ---- Scheduled: 52-content plan (2026-12-13 to 2027-01-04), auto-publish per schedule ----
    { slug: "why-does-my-toilet-run-after-flushing-at-night", title: "Why Does My Toilet Run After Flushing at Night", category: "Buying Guides", type: "Info / Guide", words: 2435, status: "published", date: "2026-12-13", image: "assets/thumbs/why-does-my-toilet-run-after-flushing-at-night-featured.jpg" },
    { slug: "how-to-fix-a-running-toilet-with-a-chain", title: "How to Fix a Running Toilet With a Chain", category: "Buying Guides", type: "Info / Guide", words: 2139, status: "published", date: "2026-12-13", image: "assets/thumbs/how-to-fix-a-running-toilet-with-a-chain-featured.jpg" },
    { slug: "how-to-fix-a-wobbly-toilet-seat-without-tools", title: "How to Fix a Wobbly Toilet Seat Without Tools (#3 plan)", category: "Toilet Seats", type: "Info / Guide", words: 0, status: "scheduled", date: "2026-12-14 Morning", image: "" },
    { slug: "best-toilet-seat-for-heavy-people-that-wont-crack", title: "Best Toilet Seat for Heavy People That Won't Crack (#4 plan)", category: "Toilet Seats", type: "Best / Roundup", words: 0, status: "scheduled", date: "2026-12-14 Afternoon", image: "" },
    { slug: "how-to-remove-a-stuck-toilet-seat-bolt", title: "How to Remove a Stuck Toilet Seat Bolt (#5 plan)", category: "Toilet Seats", type: "Info / Guide", words: 0, status: "scheduled", date: "2026-12-15 Morning", image: "" },
    { slug: "how-to-replace-a-toilet-seat-hinge-screw", title: "How to Replace a Toilet Seat Hinge Screw (#6 plan)", category: "Toilet Seats", type: "Info / Guide", words: 0, status: "scheduled", date: "2026-12-15 Afternoon", image: "" },
    { slug: "why-does-my-toilet-seat-slam-shut-on-its-own", title: "Why Does My Toilet Seat Slam Shut on Its Own (#7 plan)", category: "Toilet Seats", type: "Info / Guide", words: 0, status: "scheduled", date: "2026-12-16 Morning", image: "" },
    { slug: "best-raised-toilet-seat-for-seniors-with-grab-bars", title: "Best Raised Toilet Seat for Seniors with Grab Bars (#8 plan)", category: "Toilet Seats", type: "Best / Roundup", words: 0, status: "scheduled", date: "2026-12-16 Afternoon", image: "" },
    { slug: "why-is-my-toilet-seat-turning-yellow", title: "Why Is My Toilet Seat Turning Yellow (#9 plan)", category: "Toilet Seats", type: "Info / Guide", words: 0, status: "scheduled", date: "2026-12-17 Morning", image: "" },
    { slug: "how-to-deep-clean-under-a-toilet-seat-bumpers", title: "How to Deep Clean Under a Toilet Seat Bumpers (#10 plan)", category: "Toilet Seats", type: "Info / Guide", words: 0, status: "scheduled", date: "2026-12-17 Afternoon", image: "" },
    { slug: "what-size-toilet-seat-do-i-need-for-a-round-bowl", title: "What Size Toilet Seat Do I Need for a Round Bowl (#11 plan)", category: "Toilet Seats", type: "Info / Guide", words: 0, status: "scheduled", date: "2026-12-18 Morning", image: "" },
    { slug: "best-toilet-for-basement-bathroom-with-low-ceiling", title: "Best Toilet for Basement Bathroom with Low Ceiling (#12 plan)", category: "Best Toilets", type: "Best / Roundup", words: 0, status: "scheduled", date: "2026-12-18 Afternoon", image: "" },
    { slug: "how-long-does-a-bidet-attachment-last", title: "How Long Does a Bidet Attachment Last (#13 plan)", category: "Bidet Seats", type: "Info / Guide", words: 0, status: "scheduled", date: "2026-12-19 Morning", image: "" },
    { slug: "why-does-my-bidet-spray-weak-water-pressure", title: "Why Does My Bidet Spray Weak Water Pressure (#14 plan)", category: "Bidet Seats", type: "Info / Guide", words: 0, status: "scheduled", date: "2026-12-19 Afternoon", image: "" },
    { slug: "why-does-my-bidet-attachment-leak-at-the-t-valve", title: "Why Does My Bidet Attachment Leak at the T-Valve (#15 plan)", category: "Bidet Seats", type: "Info / Guide", words: 0, status: "scheduled", date: "2026-12-20 Morning", image: "" },
    { slug: "best-corner-toilet-for-tiny-bathroom-layouts", title: "Best Corner Toilet for Tiny Bathroom Layouts (#16 plan)", category: "Best Toilets", type: "Best / Roundup", words: 0, status: "scheduled", date: "2026-12-20 Afternoon", image: "" },
    { slug: "how-to-clean-a-bidet-nozzle-without-removing-it", title: "How to Clean a Bidet Nozzle Without Removing It (#17 plan)", category: "Bidet Seats", type: "Info / Guide", words: 0, status: "scheduled", date: "2026-12-20 Evening", image: "" },
    { slug: "can-you-put-a-bidet-on-a-one-piece-toilet", title: "Can You Put a Bidet on a One Piece Toilet (#18 plan)", category: "Bidet Seats", type: "Info / Guide", words: 0, status: "scheduled", date: "2026-12-21 Morning", image: "" },
    { slug: "can-hard-water-damage-a-bidet-seat", title: "Can Hard Water Damage a Bidet Seat (#19 plan)", category: "Bidet Seats", type: "Info / Guide", words: 0, status: "scheduled", date: "2026-12-21 Afternoon", image: "" },
    { slug: "best-toilet-paper-holder-for-rv-bathroom-walls", title: "Best Toilet Paper Holder for RV Bathroom Walls (#20 plan)", category: "Bathroom Accessories", type: "Best / Roundup", words: 0, status: "scheduled", date: "2026-12-21 Evening", image: "" },
    { slug: "why-is-there-black-mold-under-my-toilet-rim", title: "Why Is There Black Mold Under My Toilet Rim (#21 plan)", category: "Toilet Cleaners", type: "Info / Guide", words: 0, status: "scheduled", date: "2026-12-22 Morning", image: "" },
    { slug: "what-causes-brown-stains-at-the-bottom-of-a-toilet", title: "What Causes Brown Stains at the Bottom of a Toilet (#22 plan)", category: "Toilet Cleaners", type: "Info / Guide", words: 0, status: "scheduled", date: "2026-12-22 Afternoon", image: "" },
    { slug: "how-to-remove-rust-stains-from-a-toilet-seat", title: "How to Remove Rust Stains From a Toilet Seat (#23 plan)", category: "Toilet Seats", type: "Info / Guide", words: 0, status: "scheduled", date: "2026-12-22 Evening", image: "" },
    { slug: "best-bidet-attachment-for-cold-water-only", title: "Best Bidet Attachment for Cold Water Only (#24 plan)", category: "Bidet Seats", type: "Best / Roundup", words: 0, status: "scheduled", date: "2026-12-23 Morning", image: "" },
    { slug: "how-to-clean-hard-water-stains-inside-a-toilet-tank", title: "How to Clean Hard Water Stains Inside a Toilet Tank (#25 plan)", category: "Toilet Cleaners", type: "Info / Guide", words: 0, status: "scheduled", date: "2026-12-23 Afternoon", image: "" },
    { slug: "how-to-clean-a-toilet-with-coke-overnight", title: "How to Clean a Toilet With Coke Overnight (#26 plan)", category: "Toilet Cleaners", type: "Info / Guide", words: 0, status: "scheduled", date: "2026-12-23 Evening", image: "" },
    { slug: "how-to-measure-rough-in-before-buying-a-toilet", title: "How to Measure Rough-In Before Buying a Toilet (#27 plan)", category: "Buying Guides", type: "Info / Guide", words: 0, status: "scheduled", date: "2026-12-24 Morning", image: "" },
    { slug: "best-toilet-brush-with-holder-that-doesnt-drip", title: "Best Toilet Brush with Holder That Doesn't Drip (#28 plan)", category: "Bathroom Accessories", type: "Best / Roundup", words: 0, status: "scheduled", date: "2026-12-24 Afternoon", image: "" },
    { slug: "can-you-use-bleach-tablets-in-a-septic-tank", title: "Can You Use Bleach Tablets in a Septic Tank (#29 plan)", category: "Toilet Cleaners", type: "Info / Guide", words: 0, status: "scheduled", date: "2026-12-24 Evening", image: "" },
    { slug: "why-does-my-toilet-bowl-water-level-keep-dropping", title: "Why Does My Toilet Bowl Water Level Keep Dropping (#30 plan)", category: "Buying Guides", type: "Info / Guide", words: 0, status: "scheduled", date: "2026-12-25 Morning", image: "" },
    { slug: "how-to-adjust-toilet-water-level-in-the-tank", title: "How to Adjust Toilet Water Level in the Tank (#31 plan)", category: "Buying Guides", type: "Info / Guide", words: 0, status: "scheduled", date: "2026-12-25 Afternoon", image: "" },
    { slug: "best-portable-urinal-for-women-on-road-trips", title: "Best Portable Urinal for Women on Road Trips (#32 plan)", category: "Bathroom Accessories", type: "Best / Roundup", words: 0, status: "scheduled", date: "2026-12-25 Evening", image: "" },
    { slug: "how-to-stop-condensation-on-a-toilet-tank-in-summer", title: "How to Stop Condensation on a Toilet Tank in Summer (#33 plan)", category: "Buying Guides", type: "Info / Guide", words: 0, status: "scheduled", date: "2026-12-26 Morning", image: "" },
    { slug: "what-causes-a-toilet-to-bubble-when-flushing", title: "What Causes a Toilet to Bubble When Flushing (#34 plan)", category: "Buying Guides", type: "Info / Guide", words: 0, status: "scheduled", date: "2026-12-26 Afternoon", image: "" },
    { slug: "why-does-my-toilet-gurgle-when-the-sink-drains", title: "Why Does My Toilet Gurgle When the Sink Drains (#35 plan)", category: "Buying Guides", type: "Info / Guide", words: 0, status: "scheduled", date: "2026-12-26 Evening", image: "" },
    { slug: "best-toilet-seat-cushion-for-tailbone-pain", title: "Best Toilet Seat Cushion for Tailbone Pain (#36 plan)", category: "Toilet Seats", type: "Best / Roundup", words: 0, status: "scheduled", date: "2026-12-27 Morning", image: "" },
    { slug: "how-to-fix-a-toilet-that-flushes-slowly", title: "How to Fix a Toilet That Flushes Slowly (#37 plan)", category: "Buying Guides", type: "Info / Guide", words: 0, status: "scheduled", date: "2026-12-27 Afternoon", image: "" },
    { slug: "how-to-fix-a-loose-toilet-handle-that-sticks", title: "How to Fix a Loose Toilet Handle That Sticks (#38 plan)", category: "Buying Guides", type: "Info / Guide", words: 0, status: "scheduled", date: "2026-12-28 Morning", image: "" },
    { slug: "why-does-my-toilet-keep-clogging-every-week", title: "Why Does My Toilet Keep Clogging Every Week (#39 plan)", category: "Buying Guides", type: "Info / Guide", words: 0, status: "scheduled", date: "2026-12-28 Afternoon", image: "" },
    { slug: "best-slow-close-round-toilet-seat-for-kids", title: "Best Slow Close Round Toilet Seat for Kids (#40 plan)", category: "Toilet Seats", type: "Best / Roundup", words: 0, status: "scheduled", date: "2026-12-29 Morning", image: "" },
    { slug: "how-to-unclog-a-toilet-without-a-plunger-at-night", title: "How to Unclog a Toilet Without a Plunger at Night (#41 plan)", category: "Buying Guides", type: "Info / Guide", words: 0, status: "scheduled", date: "2026-12-29 Afternoon", image: "" },
    { slug: "why-is-water-pooling-behind-my-toilet-base", title: "Why Is Water Pooling Behind My Toilet Base (#42 plan)", category: "Buying Guides", type: "Info / Guide", words: 0, status: "scheduled", date: "2026-12-30 Morning", image: "" },
    { slug: "how-long-should-a-toilet-wax-ring-last", title: "How Long Should a Toilet Wax Ring Last (#43 plan)", category: "Buying Guides", type: "Info / Guide", words: 0, status: "scheduled", date: "2026-12-30 Afternoon", image: "" },
    { slug: "best-toilet-tank-cleaner-tablets-safe-for-septic", title: "Best Toilet Tank Cleaner Tablets Safe for Septic (#44 plan)", category: "Toilet Cleaners", type: "Best / Roundup", words: 0, status: "scheduled", date: "2026-12-31 Morning", image: "" },
    { slug: "how-to-tell-if-your-toilet-flange-is-broken", title: "How to Tell If Your Toilet Flange Is Broken (#45 plan)", category: "Buying Guides", type: "Info / Guide", words: 0, status: "scheduled", date: "2026-12-31 Afternoon", image: "" },
    { slug: "why-does-my-toilet-smell-like-sewer-after-rain", title: "Why Does My Toilet Smell Like Sewer After Rain (#46 plan)", category: "Buying Guides", type: "Info / Guide", words: 0, status: "scheduled", date: "2027-01-01 Morning", image: "" },
    { slug: "what-is-a-dual-flush-toilet-and-how-does-it-work", title: "What Is a Dual Flush Toilet and How Does It Work (#47 plan)", category: "Buying Guides", type: "Info / Guide", words: 0, status: "scheduled", date: "2027-01-01 Afternoon", image: "" },
    { slug: "best-folding-commode-chair-for-camping-showers", title: "Best Folding Commode Chair for Camping Showers (#48 plan)", category: "Bathroom Accessories", type: "Best / Roundup", words: 0, status: "scheduled", date: "2027-01-02 Morning", image: "" },
    { slug: "can-a-portable-camping-toilet-be-used-indoors", title: "Can a Portable Camping Toilet Be Used Indoors (#49 plan)", category: "Buying Guides", type: "Info / Guide", words: 0, status: "scheduled", date: "2027-01-02 Afternoon", image: "" },
    { slug: "how-to-empty-a-cassette-toilet-without-spilling", title: "How to Empty a Cassette Toilet Without Spilling (#50 plan)", category: "Buying Guides", type: "Info / Guide", words: 0, status: "scheduled", date: "2027-01-03 Morning", image: "" },
    { slug: "how-to-clean-a-portable-toilet-tank-after-camping", title: "How to Clean a Portable Toilet Tank After Camping (#51 plan)", category: "Buying Guides", type: "Info / Guide", words: 0, status: "scheduled", date: "2027-01-03 Afternoon", image: "" },
    { slug: "how-to-winterize-a-camping-toilet-for-storage", title: "How to Winterize a Camping Toilet for Storage (#52 plan)", category: "Buying Guides", type: "Info / Guide", words: 0, status: "scheduled", date: "2027-01-04 Morning", image: "" }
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
    $("dataAsOf").textContent = "Data as of " + DATA_AS_OF + " — 52-content plan auto-publish hobe schedule onujayi (prottek article a alada publish command lagbe na). Prottek deploy a Muse ei list update kore.";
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
