/* Muzik server — static site (with HTTP Range streaming) + download & lyrics APIs */
const http = require("http");
const fs = require("fs");
const fsp = fs.promises;
const path = require("path");
const { TRACKS, fileName, trackFilePath, buildPlaylistTxt, buildPlaylistM3u } = require("./lib/tracks");
const { LYRICS, formatLyricsTxt, formatLyricsLrc } = require("./lib/lyrics");
const { buildZip } = require("./lib/zip");
const { fetchKeyStatus, fetchModels, callOpenRouter } = require("./lib/openrouter");

const PORT = process.env.PORT || 3000;
const ROOT = __dirname;
const STATIC_ROOT = path.join(ROOT, "public");

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".mp3": "audio/mpeg",
  ".zip": "application/zip"
};

async function serveStatic(req, res, pathname) {
  let cleanPath = decodeURIComponent(pathname === "/" ? "/index.html" : pathname);
  const filePath = path.normalize(path.join(STATIC_ROOT, cleanPath));
  if (!filePath.startsWith(STATIC_ROOT)) {
    res.writeHead(403, { "Content-Type": "text/plain" });
    return res.end("Forbidden");
  }
  let stat;
  try {
    stat = await fsp.stat(filePath);
    if (!stat.isFile()) throw new Error("not a file");
  } catch {
    res.writeHead(404, { "Content-Type": "text/plain" });
    return res.end("Not found");
  }

  const ext = path.extname(filePath).toLowerCase();
  const contentType = MIME[ext] || "application/octet-stream";
  const total = stat.size;
  const range = req.headers.range;

  if (range) {
    const match = /^bytes=(\d*)-(\d*)$/.exec(range.trim());
    if (!match) {
      res.writeHead(416, { "Content-Range": `bytes */${total}` });
      return res.end();
    }
    const start = match[1] ? parseInt(match[1], 10) : 0;
    const end = match[2] ? Math.min(parseInt(match[2], 10), total - 1) : total - 1;
    if (start > end || start >= total) {
      res.writeHead(416, { "Content-Range": `bytes */${total}` });
      return res.end();
    }
    res.writeHead(206, {
      "Content-Type": contentType,
      "Content-Range": `bytes ${start}-${end}/${total}`,
      "Accept-Ranges": "bytes",
      "Content-Length": end - start + 1,
      "Cache-Control": ext === ".mp3" || ext === ".svg" ? "public, max-age=86400" : "no-cache"
    });
    fs.createReadStream(filePath, { start, end }).pipe(res);
    return;
  }

  res.writeHead(200, {
    "Content-Type": contentType,
    "Content-Length": total,
    "Accept-Ranges": "bytes",
    "Cache-Control": ext === ".mp3" || ext === ".svg" ? "public, max-age=86400" : "no-cache"
  });
  fs.createReadStream(filePath).pipe(res);
}

async function buildTracksZip(tracks, folderName, heading) {
  const files = [
    { name: `${folderName}/playlist.txt`, data: Buffer.from(buildPlaylistTxt(tracks, heading), "utf8") },
    { name: `${folderName}/playlist.m3u`, data: Buffer.from(buildPlaylistM3u(tracks), "utf8") }
  ];
  for (const t of tracks) {
    const data = await fsp.readFile(trackFilePath(ROOT, t));
    files.push({ name: `${folderName}/${fileName(t)}`, data });
    const lines = LYRICS[t.id];
    if (lines) {
      files.push({
        name: `${folderName}/lyrics/${fileName(t).replace(/\.mp3$/i, ".txt")}`,
        data: Buffer.from(formatLyricsTxt(t, lines), "utf8")
      });
    }
  }
  return buildZip(files);
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://localhost:${PORT}`);
  const pathname = url.pathname;

  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    res.writeHead(204);
    return res.end();
  }

  if (pathname === "/api/openrouter") {
    const origin = `http://${req.headers.host || `localhost:${PORT}`}`;
    try {
      if (req.method === "GET") {
        const action = String(url.searchParams.get("action") || "status").toLowerCase();
        res.writeHead(200, { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" });
        if (action === "models") {
          const freeOnly = url.searchParams.get("free") === "1" || url.searchParams.get("free") === "true";
          const limit = parseInt(url.searchParams.get("limit") || "50", 10) || 50;
          return res.end(JSON.stringify(await fetchModels({ freeOnly, limit, siteOrigin: origin })));
        }
        return res.end(JSON.stringify(await fetchKeyStatus(origin)));
      }
      if (req.method === "POST") {
        const body = await new Promise((resolve, reject) => {
          let raw = "";
          req.on("data", (c) => { raw += c; if (raw.length > 100000) reject(new Error("Body too large")); });
          req.on("end", () => {
            if (!raw.trim()) return resolve({});
            try { resolve(JSON.parse(raw)); } catch (e) { reject(e); }
          });
          req.on("error", reject);
        });
        const result = await callOpenRouter({
          mode: body.mode || "recommend",
          prompt: body.prompt || "",
          trackId: body.trackId ?? null,
          model: body.model || "",
          messages: body.messages || null,
          siteOrigin: origin
        });
        res.writeHead(result.status, { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" });
        return res.end(JSON.stringify(result.body));
      }
      res.writeHead(405, { "Content-Type": "application/json" });
      return res.end(JSON.stringify({ error: "Method not allowed" }));
    } catch (e) {
      res.writeHead(500, { "Content-Type": "application/json" });
      return res.end(JSON.stringify({ ok: false, error: "OpenRouter request failed", detail: String(e.message || e) }));
    }
  }

  if (pathname === "/api/tracks") {
    res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
    return res.end(JSON.stringify(TRACKS));
  }

  if (pathname === "/api/lyrics") {
    const id = parseInt(url.searchParams.get("id"), 10);
    const track = TRACKS.find((t) => t.id === id);
    if (!track) {
      res.writeHead(404, { "Content-Type": "application/json" });
      return res.end(JSON.stringify({ error: "Track not found" }));
    }
    const lines = LYRICS[track.id] || [];
    res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
    return res.end(JSON.stringify({
      id: track.id,
      title: track.title,
      artist: track.artist,
      genre: track.genre,
      vocals: Boolean(track.vocals),
      lines,
      text: formatLyricsTxt(track, lines),
      lrc: formatLyricsLrc(track, lines)
    }));
  }

  if (pathname === "/api/download") {
    const id = parseInt(url.searchParams.get("id"), 10);
    const track = TRACKS.find((t) => t.id === id);
    if (!track) {
      res.writeHead(404, { "Content-Type": "application/json" });
      return res.end(JSON.stringify({ error: "Track not found" }));
    }
    try {
      const buf = await fsp.readFile(trackFilePath(ROOT, track));
      const dlName = fileName(track).replace(/"/g, "");
      res.writeHead(200, {
        "Content-Type": "audio/mpeg",
        "Content-Disposition": `attachment; filename="${dlName}"; filename*=UTF-8''${encodeURIComponent(dlName)}`,
        "Content-Length": buf.length,
        "Cache-Control": "no-store"
      });
      return res.end(buf);
    } catch (e) {
      res.writeHead(500, { "Content-Type": "application/json" });
      return res.end(JSON.stringify({ error: "Failed to read track", detail: String(e.message || e) }));
    }
  }

  if (pathname === "/api/download-selected") {
    const rawIds = (url.searchParams.get("ids") || "").split(",").map((x) => parseInt(x.trim(), 10)).filter(Boolean);
    const idSet = new Set(rawIds);
    const selected = TRACKS.filter((t) => idSet.has(t.id));
    if (!selected.length) {
      res.writeHead(400, { "Content-Type": "application/json" });
      return res.end(JSON.stringify({ error: "No valid track IDs provided" }));
    }
    try {
      const zip = await buildTracksZip(selected, "muzik-selected-music", "Muzik — Selected Music Playlist");
      res.writeHead(200, {
        "Content-Type": "application/zip",
        "Content-Disposition": 'attachment; filename="muzik-selected-music.zip"',
        "Content-Length": zip.length,
        "Cache-Control": "no-store"
      });
      return res.end(zip);
    } catch (e) {
      res.writeHead(500, { "Content-Type": "application/json" });
      return res.end(JSON.stringify({ error: "Failed to build ZIP", detail: String(e.message || e) }));
    }
  }

  if (pathname === "/api/download-all") {
    try {
      const zip = await buildTracksZip(TRACKS, "muzik-all-music", "Muzik — All Music Playlist");
      res.writeHead(200, {
        "Content-Type": "application/zip",
        "Content-Disposition": 'attachment; filename="muzik-all-music.zip"',
        "Content-Length": zip.length,
        "Cache-Control": "no-store"
      });
      return res.end(zip);
    } catch (e) {
      res.writeHead(500, { "Content-Type": "application/json" });
      return res.end(JSON.stringify({ error: "Failed to build ZIP", detail: String(e.message || e) }));
    }
  }

  serveStatic(req, res, pathname);
});

server.listen(PORT, "0.0.0.0", () => {
  console.log(`🎵 Muzik running at http://0.0.0.0:${PORT}`);
  console.log(`   Tracks:       http://0.0.0.0:${PORT}/api/tracks`);
  console.log(`   Download all: http://0.0.0.0:${PORT}/api/download-all`);
});
