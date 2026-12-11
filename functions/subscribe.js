// ToiletBuyGuide — own newsletter system.
// POST /subscribe
// Stores the subscriber in Cloudflare KV (binding: SUBSCRIBERS).
// No external email service is involved. If the KV binding is not
// configured yet, this returns 503 — it never silently drops a signup.
//
// Setup (see README.md "Newsletter (own system)"): in the Cloudflare
// Pages dashboard, bind a KV namespace called SUBSCRIBERS to this
// project, then redeploy.

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MAX_EMAIL_LEN = 254;
const MAX_NAME_LEN = 100;
const RATE_LIMIT_PER_HOUR = 10;
const ALLOWED_ORIGINS = [
  "https://toiletbuyguide.com",
  "https://www.toiletbuyguide.com",
];

function json(body, status, origin) {
  const headers = { "Content-Type": "application/json" };
  if (origin) headers["Access-Control-Allow-Origin"] = origin;
  return new Response(JSON.stringify(body), { status, headers });
}

function allowedOrigin(request) {
  const origin = request.headers.get("Origin");
  if (!origin) return null; // Same-origin form POSTs send no Origin in some cases.
  if (ALLOWED_ORIGINS.includes(origin)) return origin;
  if (origin.startsWith("http://localhost:")) return origin;
  return false;
}

function isValidEmail(email) {
  if (typeof email !== "string") return false;
  if (email.length === 0 || email.length > MAX_EMAIL_LEN) return false;
  if (!EMAIL_RE.test(email)) return false;
  if (email.includes("..")) return false;
  return true;
}

async function sha256Hex(text) {
  const data = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(text),
  );
  return [...new Uint8Array(data)]
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export async function onRequestPost(context) {
  const { request, env } = context;
  const origin = allowedOrigin(request);
  if (origin === false) {
    return json({ ok: false, error: "Origin not allowed." }, 403);
  }

  // Storage must be wired up, or we say so plainly.
  if (!env.SUBSCRIBERS) {
    return json(
      {
        ok: false,
        error:
          "Newsletter storage is not configured yet. Please try again later.",
      },
      503,
    );
  }

  let data;
  const contentType = request.headers.get("Content-Type") || "";
  try {
    if (contentType.includes("application/json")) {
      data = await request.json();
    } else {
      const form = await request.formData();
      data = Object.fromEntries(form.entries());
    }
  } catch {
    return json({ ok: false, error: "Could not read the form." }, 400, origin);
  }

  // Honeypot anti-spam: bots fill the hidden "website" field, humans don't.
  if (data.website && String(data.website).trim() !== "") {
    // Pretend success so bots cannot tell they were caught.
    return json({ ok: true, message: "You're subscribed!" }, 200, origin);
  }

  const email = String(data.email || "").trim().toLowerCase();
  const name = String(data.name || "").trim().slice(0, MAX_NAME_LEN);
  const source = String(data.source || "website").slice(0, 80);

  if (!isValidEmail(email)) {
    return json(
      { ok: false, error: "Please enter a valid email address." },
      400,
      origin,
    );
  }

  // Rate limit: max 10 attempts per hour per IP.
  const ip =
    request.headers.get("CF-Connecting-IP") ||
    request.headers.get("X-Forwarded-For") ||
    "unknown";
  const rateKey = "rl:" + (await sha256Hex(ip)).slice(0, 16);
  try {
    const count = parseInt((await env.SUBSCRIBERS.get(rateKey)) || "0", 10);
    if (count >= RATE_LIMIT_PER_HOUR) {
      return json(
        { ok: false, error: "Too many attempts. Please try again later." },
        429,
        origin,
      );
    }
    await env.SUBSCRIBERS.put(rateKey, String(count + 1), {
      expirationTtl: 3600,
    });
  } catch {
    // If the rate-limit write fails, continue — the signup itself matters more.
  }

  const key = "sub:" + (await sha256Hex(email));
  try {
    const existing = await env.SUBSCRIBERS.get(key, "json");
    if (existing && existing.status === "subscribed") {
      return json(
        { ok: true, message: "You're already subscribed — welcome back!" },
        200,
        origin,
      );
    }
    const record = {
      email,
      name: name || "",
      source,
      status: "subscribed",
      subscribedAt: new Date().toISOString(),
    };
    await env.SUBSCRIBERS.put(key, JSON.stringify(record));
    return json(
      { ok: true, message: "You're subscribed! Welcome to ToiletBuyGuide." },
      200,
      origin,
    );
  } catch (err) {
    return json(
      { ok: false, error: "Something went wrong saving your subscription." },
      500,
      origin,
    );
  }
}

export async function onRequestOptions(context) {
  const origin = allowedOrigin(context.request);
  if (origin === false) return new Response(null, { status: 403 });
  return new Response(null, {
    status: 204,
    headers: {
      ...(origin ? { "Access-Control-Allow-Origin": origin } : {}),
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    },
  });
}
