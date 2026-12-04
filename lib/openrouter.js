/* Shared OpenRouter API helper (used by server.js and Vercel api/openrouter.js) */
const { TRACKS } = require("./tracks");
const { LYRICS } = require("./lyrics");

const OPENROUTER_BASE = "https://openrouter.ai/api/v1";
const ENV_KEY_NAME = "OPENROUTER_API_KEY";
const ENV_MODEL_NAME = "OPENROUTER_MODEL";

function getApiKey() {
  return String(process.env.OPENROUTER_API_KEY || process.env.OPENROUTER_KEY || "").trim();
}

function getDefaultModel() {
  return String(process.env.OPENROUTER_MODEL || "openrouter/free").trim() || "openrouter/free";
}

function buildHeaders(apiKey, siteOrigin) {
  const headers = {
    "Content-Type": "application/json",
    "HTTP-Referer": siteOrigin || "https://muzik-bice.vercel.app",
    "X-Title": "Muzik"
  };
  if (apiKey) headers["Authorization"] = `Bearer ${apiKey}`;
  return headers;
}

function extractTrackIds(text) {
  const validIds = new Set(TRACKS.map((t) => t.id));
  const seen = new Set();
  const ordered = [];
  // Prefer JSON parse first
  const jsonMatch = String(text || "").match(/\{[\s\S]*\}/);
  if (jsonMatch) {
    try {
      const parsed = JSON.parse(jsonMatch[0]);
      if (Array.isArray(parsed.trackIds)) {
        for (const raw of parsed.trackIds) {
          const id = parseInt(raw, 10);
          if (validIds.has(id) && !seen.has(id)) {
            seen.add(id);
            ordered.push(id);
          }
        }
        return { parsed, ordered };
      }
    } catch {
      // fall through to regex match
    }
  }
  const matches = String(text || "").match(/\b([1-9]|[12][0-9]|30)\b/g) || [];
  for (const m of matches) {
    const id = parseInt(m, 10);
    if (validIds.has(id) && !seen.has(id)) {
      seen.add(id);
      ordered.push(id);
      if (ordered.length >= 8) break;
    }
  }
  return { parsed: null, ordered };
}

function catalogSummary() {
  return TRACKS.map(
    (t) => `${t.id}. "${t.title}" — ${t.artist} [${t.genre}, ${t.duration}s${t.vocals ? ", English Vocals" : ", Instrumental"}]`
  ).join("\n");
}

async function fetchKeyStatus(siteOrigin) {
  const apiKey = getApiKey();
  const defaultModel = getDefaultModel();
  if (!apiKey) {
    return {
      configured: false,
      valid: false,
      envVar: ENV_KEY_NAME,
      modelEnvVar: ENV_MODEL_NAME,
      defaultModel,
      keyInfo: null,
      message: `Add ${ENV_KEY_NAME} in Vercel Project Settings -> Environment Variables.`
    };
  }
  try {
    const resp = await fetch(`${OPENROUTER_BASE}/key`, {
      method: "GET",
      headers: buildHeaders(apiKey, siteOrigin),
      signal: AbortSignal.timeout(10000)
    });
    const data = await resp.json().catch(() => ({}));
    if (!resp.ok) {
      return {
        configured: true,
        valid: false,
        envVar: ENV_KEY_NAME,
        modelEnvVar: ENV_MODEL_NAME,
        defaultModel,
        keyInfo: null,
        error: data?.error?.message || `OpenRouter returned HTTP ${resp.status}`
      };
    }
    return {
      configured: true,
      valid: true,
      envVar: ENV_KEY_NAME,
      modelEnvVar: ENV_MODEL_NAME,
      defaultModel,
      keyInfo: data?.data || data
    };
  } catch (e) {
    return {
      configured: true,
      valid: false,
      envVar: ENV_KEY_NAME,
      modelEnvVar: ENV_MODEL_NAME,
      defaultModel,
      keyInfo: null,
      error: String(e.message || e)
    };
  }
}

async function fetchModels({ freeOnly = false, limit = 50, siteOrigin } = {}) {
  const apiKey = getApiKey();
  const resp = await fetch(`${OPENROUTER_BASE}/models`, {
    method: "GET",
    headers: buildHeaders(apiKey, siteOrigin),
    signal: AbortSignal.timeout(12000)
  });
  if (!resp.ok) {
    const err = await resp.text().catch(() => "");
    throw new Error(`OpenRouter /models HTTP ${resp.status}: ${err.slice(0, 200)}`);
  }
  const payload = await resp.json();
  const list = Array.isArray(payload.data) ? payload.data : [];
  const simplified = list.map((m) => {
    const promptPrice = parseFloat(m?.pricing?.prompt ?? "0");
    const compPrice = parseFloat(m?.pricing?.completion ?? "0");
    const isFree = m.id === "openrouter/free" || m.id.endsWith(":free") || (promptPrice === 0 && compPrice === 0);
    return {
      id: m.id,
      name: m.name || m.id,
      context_length: m.context_length || null,
      is_free: isFree,
      pricing: m.pricing || null
    };
  });

  const filtered = freeOnly ? simplified.filter((m) => m.is_free) : simplified;
  // Pin routers + free models first
  const priority = ["openrouter/free", "openrouter/auto"];
  filtered.sort((a, b) => {
    const pa = priority.indexOf(a.id);
    const pb = priority.indexOf(b.id);
    if (pa !== -1 || pb !== -1) return (pa === -1 ? 99 : pa) - (pb === -1 ? 99 : pb);
    if (a.is_free !== b.is_free) return a.is_free ? -1 : 1;
    return a.name.localeCompare(b.name);
  });

  return {
    ok: true,
    total: simplified.length,
    count: Math.min(filtered.length, Math.max(1, Math.min(200, limit))),
    defaultModel: getDefaultModel(),
    models: filtered.slice(0, Math.max(1, Math.min(200, limit)))
  };
}

async function callOpenRouter({ mode = "recommend", prompt = "", trackId = null, model = "", messages = null, siteOrigin } = {}) {
  const apiKey = getApiKey();
  if (!apiKey) {
    return {
      status: 503,
      body: {
        ok: false,
        configured: false,
        envVar: ENV_KEY_NAME,
        error: `${ENV_KEY_NAME} is not configured on the server. Add it in Vercel -> Settings -> Environment Variables.`
      }
    };
  }

  const chosenModel = String(model || "").trim() || getDefaultModel();
  let apiMessages;

  if (Array.isArray(messages) && messages.length) {
    apiMessages = messages;
  } else if (mode === "explain") {
    const t = TRACKS.find((x) => x.id === Number(trackId));
    if (!t) {
      return { status: 400, body: { ok: false, error: "Valid trackId is required for mode=explain" } };
    }
    const lyricLines = (LYRICS[t.id] || []).slice(0, 24).map((l) => `[${l.section}] ${l.text}`).join("\n");
    apiMessages = [
      {
        role: "system",
        content:
          "You are Muzik AI DJ. Analyze the selected track cleanly and suggest 3 matching tracks from the catalog.\n" +
          'Reply ONLY with valid JSON: {"summary":"2-3 punchy sentences about vibe/energy/themes","vibeTags":["tag1","tag2","tag3"],"trackIds":[id1,id2,id3]}'
      },
      {
        role: "user",
        content:
          `Track: #${t.id} "${t.title}" by ${t.artist} (Genre: ${t.genre}, Duration: ${t.duration}s, ${t.vocals ? "English Vocals" : "Instrumental"})\n` +
          `Lyrics / Beat Map:\n${lyricLines}\n\nFull Catalog:\n${catalogSummary()}`
      }
    ];
  } else if (mode === "chat") {
    apiMessages = [
      {
        role: "system",
        content:
          "You are Muzik AI DJ, helping listeners explore the Muzik 30-track catalog. Answer concisely and cite track titles & IDs when relevant.\nCatalog:\n" +
          catalogSummary()
      },
      { role: "user", content: String(prompt || "Suggest some tracks for me.").slice(0, 1200) }
    ];
  } else {
    // recommend mode
    const userPrompt = String(prompt || "Give me a hyped phonk and workout mix").slice(0, 800);
    apiMessages = [
      {
        role: "system",
        content:
          "You are Muzik AI DJ. Pick 4 to 7 tracks strictly from the provided Muzik catalog that best match the user's mood or request.\n" +
          'Reply ONLY with valid JSON: {"playlistName":"Short catchy mix name","summary":"1-2 upbeat sentences explaining the vibe","trackIds":[1,2,3,4]}\n\nCatalog:\n' +
          catalogSummary()
      },
      { role: "user", content: userPrompt }
    ];
  }

  const resp = await fetch(`${OPENROUTER_BASE}/chat/completions`, {
    method: "POST",
    headers: buildHeaders(apiKey, siteOrigin),
    body: JSON.stringify({
      model: chosenModel,
      messages: apiMessages,
      temperature: 0.7,
      max_tokens: 550
    }),
    signal: AbortSignal.timeout(25000)
  });

  const data = await resp.json().catch(() => ({}));
  if (!resp.ok) {
    return {
      status: resp.status >= 400 && resp.status < 600 ? resp.status : 502,
      body: {
        ok: false,
        configured: true,
        model: chosenModel,
        error: data?.error?.message || `OpenRouter error (HTTP ${resp.status})`,
        raw: data
      }
    };
  }

  const rawContent = data?.choices?.[0]?.message?.content || "";
  const { parsed, ordered } = extractTrackIds(rawContent);
  const trackMap = new Map(TRACKS.map((t) => [t.id, t]));
  const useOrdered = mode === "chat" && !parsed?.trackIds ? [] : ordered;
  const tracks = useOrdered.map((id) => trackMap.get(id)).filter(Boolean);

  return {
    status: 200,
    body: {
      ok: true,
      configured: true,
      mode,
      model: data.model || chosenModel,
      playlistName: parsed?.playlistName || null,
      vibeTags: Array.isArray(parsed?.vibeTags) ? parsed.vibeTags : [],
      reply: parsed?.summary || rawContent,
      trackIds: tracks.map((t) => t.id),
      tracks,
      usage: data.usage || null,
      raw: data
    }
  };
}

module.exports = {
  ENV_KEY_NAME,
  ENV_MODEL_NAME,
  getApiKey,
  getDefaultModel,
  fetchKeyStatus,
  fetchModels,
  callOpenRouter
};
