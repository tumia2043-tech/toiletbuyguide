// ToiletBuyGuide — own newsletter system.
// POST /unsubscribe  (JSON or form body: { email })
// GET  /unsubscribe?email=you@example.com
// Removes the subscriber from Cloudflare KV (binding: SUBSCRIBERS).
// The reply never reveals whether the address was on the list.
// NOTE: this version has no signed token — anyone who knows an address
// can remove it. That is acceptable for a list that is only used for
// ToiletBuyGuide tips, but add a signed unsubscribe token when real
// bulk emails start going out (see README.md "Newsletter (own system)").

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function json(body, status) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
  });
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

async function handle(context) {
  const { request, env } = context;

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

  let email = "";
  try {
    if (request.method === "POST") {
      const contentType = request.headers.get("Content-Type") || "";
      if (contentType.includes("application/json")) {
        const data = await request.json();
        email = String(data.email || "");
      } else {
        const form = await request.formData();
        email = String(form.get("email") || "");
      }
    } else {
      email = new URL(request.url).searchParams.get("email") || "";
    }
  } catch {
    return json({ ok: false, error: "Could not read the request." }, 400);
  }

  email = email.trim().toLowerCase();
  if (!EMAIL_RE.test(email) || email.length > 254) {
    return json({ ok: false, error: "Please enter a valid email address." }, 400);
  }

  try {
    await env.SUBSCRIBERS.delete("sub:" + (await sha256Hex(email)));
  } catch {
    return json(
      { ok: false, error: "Something went wrong. Please try again later." },
      500,
    );
  }

  // Same message whether or not the address was on the list.
  return json(
    {
      ok: true,
      message: "If that email was subscribed, it has been removed.",
    },
    200,
  );
}

export async function onRequestPost(context) {
  return handle(context);
}

export async function onRequestGet(context) {
  return handle(context);
}
