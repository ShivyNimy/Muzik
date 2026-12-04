/* Vercel serverless: GET & POST /api/openrouter — OpenRouter key status, live models, & AI DJ proxy */
const { fetchKeyStatus, fetchModels, callOpenRouter } = require("../lib/openrouter");

async function readJsonBody(req) {
  if (req.body && typeof req.body === "object") return req.body;
  if (typeof req.body === "string" && req.body.trim()) return JSON.parse(req.body);
  return await new Promise((resolve, reject) => {
    let raw = "";
    req.on("data", (chunk) => {
      raw += chunk;
      if (raw.length > 100000) reject(new Error("Body too large"));
    });
    req.on("end", () => {
      if (!raw.trim()) return resolve({});
      try { resolve(JSON.parse(raw)); } catch (e) { reject(e); }
    });
    req.on("error", reject);
  });
}

function getOrigin(req) {
  const host = req.headers["x-forwarded-host"] || req.headers.host;
  const proto = req.headers["x-forwarded-proto"] || "https";
  return host ? `${proto}://${host}` : "https://muzik-bice.vercel.app";
}

module.exports = async (req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") {
    res.statusCode = 204;
    return res.end();
  }

  const origin = getOrigin(req);

  try {
    if (req.method === "GET") {
      const parsedUrl = new URL(req.url || "/", origin);
      const qAction = req.query?.action ?? parsedUrl.searchParams.get("action");
      const qFree = req.query?.free ?? parsedUrl.searchParams.get("free");
      const qLimit = req.query?.limit ?? parsedUrl.searchParams.get("limit");
      const action = String(qAction || "status").toLowerCase();
      res.setHeader("Content-Type", "application/json; charset=utf-8");
      res.setHeader("Cache-Control", "no-store");
      if (action === "models") {
        const freeOnly = qFree === "1" || qFree === "true";
        const limit = parseInt(qLimit || "50", 10) || 50;
        const result = await fetchModels({ freeOnly, limit, siteOrigin: origin });
        return res.end(JSON.stringify(result));
      }
      const status = await fetchKeyStatus(origin);
      return res.end(JSON.stringify(status));
    }

    if (req.method === "POST") {
      const body = await readJsonBody(req);
      const result = await callOpenRouter({
        mode: body.mode || "recommend",
        prompt: body.prompt || "",
        trackId: body.trackId ?? null,
        model: body.model || "",
        messages: body.messages || null,
        siteOrigin: origin
      });
      res.statusCode = result.status;
      res.setHeader("Content-Type", "application/json; charset=utf-8");
      res.setHeader("Cache-Control", "no-store");
      return res.end(JSON.stringify(result.body));
    }

    res.statusCode = 405;
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    res.end(JSON.stringify({ error: "Method not allowed" }));
  } catch (e) {
    res.statusCode = 500;
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    res.end(JSON.stringify({ ok: false, error: "OpenRouter request failed", detail: String(e.message || e) }));
  }
};
