// @ts-nocheck
// Shared quiz counter for Vercel.
// GET  /api/count  returns { "count": 12 }
// POST /api/count  adds one, then returns the new count
// Needs an Upstash Redis database connected to the project (see README.md).

const KEY = "plant-native-stl:quiz-count";
const url = () => process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const token = () => process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;

async function redis(...command) {
  const res = await fetch(url(), {
    method: "POST",
    headers: { Authorization: `Bearer ${token()}`, "Content-Type": "application/json" },
    body: JSON.stringify(command),
  });
  const data = await res.json();
  if (!res.ok || data.error) throw new Error(data.error || `Redis answered ${res.status}`);
  return Number(data.result) || 0;
}

const reply = (body, status = 200, cache = "no-store") =>
  Response.json(body, { status, headers: { "Cache-Control": cache } });

export default {
  async fetch(request) {
    if (!url() || !token()) return reply({ error: "Database not connected yet" }, 503);
    try {
      if (request.method === "GET") {
        return reply({ count: await redis("GET", KEY) }, 200, "public, max-age=0, s-maxage=10");
      }
      if (request.method === "POST") {
        // Only accept counts that come from this website's own pages.
        const origin = request.headers.get("origin");
        const host = request.headers.get("x-forwarded-host") || request.headers.get("host");
        if (!origin || new URL(origin).host !== host) return reply({ error: "Not allowed" }, 403);
        return reply({ count: await redis("INCR", KEY) });
      }
      return reply({ error: "Use GET or POST" }, 405);
    } catch (error) {
      console.error("Quiz counter:", error);
      return reply({ error: "Counter unavailable" }, 502);
    }
  },
};
