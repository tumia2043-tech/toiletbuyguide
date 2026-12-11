# ToiletBuyGuide.com

**Cleaner comfort for every bathroom.**

Research-based Amazon affiliate buying guides for toilets, bidet seats, toilet seats, bathroom accessories and toilet cleaners. Written and edited by Emma Rose.

## Categories
- Best Toilets
- Bidet Seats
- Toilet Seats
- Bathroom Accessories
- Toilet Cleaners
- Buying Guides

## Trust pages
- How We Test / Review Methodology
- Affiliate Disclosure
- About + Author (Emma Rose)
- Editorial Policy

## Newsletter (own system — no external email service)

The site collects its own newsletter subscribers. There is no Mailchimp,
Hostinger Reach, or any other mailing provider involved.

**How it works**

- The homepage band and the single-post sidebar forms POST to `/subscribe`
  (see `assets/newsletter.js`). The form has a hidden honeypot field and
  the server limits sign-up attempts to 10 per hour per IP.
- `functions/subscribe.js` (Cloudflare Pages Function) validates the
  email, blocks duplicates, and stores the subscriber in Cloudflare KV
  (binding name `SUBSCRIBERS`). If KV is not bound yet it answers 503 —
  a signup is never silently dropped.
- `functions/unsubscribe.js` removes an address from KV
  (POST `{"email": ...}` or GET `/unsubscribe?email=...`).
- `functions/admin-subscribers.js` lists subscribers as JSON or CSV
  (download), protected by the `NEWSLETTER_ADMIN_TOKEN` environment
  variable. If the token is not set, the endpoint stays closed (503).
- `wrangler.toml` documents the KV binding for CLI deploys.

**Setup — do this once in the Cloudflare dashboard (required before the
form can collect anyone)**

1. Cloudflare dashboard → Storage → KV → Create a namespace named
   `toiletbuyguide-subscribers`. Copy its namespace ID.
2. Workers & Pages → `toiletbuyguide` → Settings → Functions →
   KV namespace bindings → Add binding:
   Variable name `SUBSCRIBERS`, KV namespace
   `toiletbuyguide-subscribers`.
3. Same project → Settings → Environment variables → Production → Add:
   `NEWSLETTER_ADMIN_TOKEN` = a long random token you generate yourself
   (never commit a real token to the repo). This protects the admin list.
4. Redeploy — any push to GitHub `main` triggers a deploy, and the
   `functions/` folder is picked up automatically.
5. Test: submit the form on the live site. A bad email should be rejected,
   a good one should answer "You're subscribed!", and a second submit of
   the same email should answer "You're already subscribed".
6. See the list: `https://toiletbuyguide.com/admin-subscribers?format=csv&token=YOUR_TOKEN`
   (JSON with `?format=json`). Keep the token private; rotate it in the
   dashboard if it ever leaks.

**What this system does NOT do (yet)**

- It collects and stores subscribers only — it does **not send emails**.
  Until a sending step is added, no email goes out automatically when
  someone subscribes. To send a tip email, export the CSV from the admin
  endpoint and send it from any mail tool you choose, or later add a
  sending function (Cloudflare Email Routing / a transactional-mail API).
  The Privacy Policy says this plainly.
- The unsubscribe endpoint has no signed token in this version: anyone
  who knows an address can remove it. Add a signed unsubscribe token
  when real bulk emails start going out.
- Locally (opening the HTML files without Cloudflare) the form cannot
  reach `/subscribe` — the Functions only run on the deployed site.
  That is expected: test on the live site after step 4.

<!-- Redeploy trigger: 2026-12-11 10:43 Asia/Riyadh -->

<!-- Redeploy trigger after Deploy command set to echo ok: 2026-12-11 11:31 Asia/Riyadh -->
