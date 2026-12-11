// ToiletBuyGuide — own newsletter system.
// GET /admin-subscribers?format=json|csv&token=YOUR_ADMIN_TOKEN
// Returns the subscriber list stored in Cloudflare KV (binding: SUBSCRIBERS).
// Protected by the NEWSLETTER_ADMIN_TOKEN environment variable.
//
// Usage:
//   JSON: https://toiletbuyguide.com/admin-subscribers?format=json&token=TOKEN
//   CSV:  https://toiletbuyguide.com/admin-subscribers?format=csv&token=TOKEN
//   (or send the token as an "Authorization: Bearer TOKEN" / "X-Admin-Token" header)
// The CSV download is how the list is used to send tips until a proper
// sending step is added — see README.md "Newsletter (own system)".
//
// SECURITY: never share the token, never commit it to the repo, and
// rotate it in the Cloudflare dashboard if it ever leaks. If
// NEWSLETTER_ADMIN_TOKEN is not set at all, this endpoint stays closed
// (503) rather than exposing the list.

function safeEqual(a, b) {
  if (typeof a !== "string" || typeof b !== "string") return false;
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

function csvCell(value) {
  const s = String(value ?? "");
  if (/[",\n]/.test(s)) return '"' + s.replace(/"/g, '""') + '"';
  return s;
}

export async function onRequestGet(context) {
  const { request, env } = context;

  const configuredToken = env.NEWSLETTER_ADMIN_TOKEN;
  if (!configuredToken) {
    return new Response(
      JSON.stringify({
        ok: false,
        error: "Admin access is not configured yet.",
      }),
      { status: 503, headers: { "Content-Type": "application/json" } },
    );
  }

  const url = new URL(request.url);
  const supplied =
    url.searchParams.get("token") ||
    request.headers.get("X-Admin-Token") ||
    (request.headers.get("Authorization") || "").replace(/^Bearer\s+/i, "");

  if (!safeEqual(supplied, configuredToken)) {
    return new Response(JSON.stringify({ ok: false, error: "Not authorized." }), {
      status: 401,
      headers: { "Content-Type": "application/json" },
    });
  }

  if (!env.SUBSCRIBERS) {
    return new Response(
      JSON.stringify({ ok: false, error: "Newsletter storage is not configured." }),
      { status: 503, headers: { "Content-Type": "application/json" } },
    );
  }

  // Collect every subscriber (KV list paginates, so follow the cursor).
  const subscribers = [];
  let cursor;
  try {
    do {
      const page = await env.SUBSCRIBERS.list({
        prefix: "sub:",
        limit: 1000,
        ...(cursor ? { cursor } : {}),
      });
      for (const entry of page.keys) {
        const record = await env.SUBSCRIBERS.get(entry.name, "json");
        if (record && record.status === "subscribed") subscribers.push(record);
      }
      cursor = page.cursor;
    } while (cursor && subscribers.length < 10000);
  } catch {
    return new Response(
      JSON.stringify({ ok: false, error: "Could not read the subscriber list." }),
      { status: 500, headers: { "Content-Type": "application/json" } },
    );
  }

  subscribers.sort((a, b) =>
    String(b.subscribedAt || "").localeCompare(String(a.subscribedAt || "")),
  );

  const format = (url.searchParams.get("format") || "json").toLowerCase();
  if (format === "csv") {
    const header = "email,name,subscribed_at,source\n";
    const rows = subscribers
      .map((s) =>
        [csvCell(s.email), csvCell(s.name), csvCell(s.subscribedAt), csvCell(s.source)].join(","),
      )
      .join("\n");
    return new Response(header + rows + (rows ? "\n" : ""), {
      status: 200,
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition":
          'attachment; filename="toiletbuyguide-subscribers.csv"',
      },
    });
  }

  return new Response(
    JSON.stringify({ ok: true, count: subscribers.length, subscribers }, null, 2),
    { status: 200, headers: { "Content-Type": "application/json" } },
  );
}
