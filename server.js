/* Muzik server — static site + download APIs (no external deps) */
const http = require("http");
const https = require("https");
const fs = require("fs");
const path = require("path");

const PORT = process.env.PORT || 3000;
const ROOT = __dirname;

/* ---------- Track catalog (keep in sync with app.js) ---------- */
const TRACKS = [
  { id: 1,  title: "Neon Horizons",      artist: "Aria Vale",     genre: "Electronic", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" },
  { id: 2,  title: "Midnight Drive",     artist: "KAIRO",         genre: "Synthwave",  url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3" },
  { id: 3,  title: "Golden Hour",        artist: "Luna Waves",    genre: "Chill",      url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3" },
  { id: 4,  title: "Echoes in the Rain", artist: "The Wanderers", genre: "Indie",      url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3" },
  { id: 5,  title: "Pulse",              artist: "NOVA",          genre: "Dance",      url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3" },
  { id: 6,  title: "Silent Stars",       artist: "Celeste",       genre: "Ambient",    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3" },
  { id: 7,  title: "Fire & Ice",         artist: "Blaze Theory",  genre: "Rock",       url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3" },
  { id: 8,  title: "Ocean Breeze",       artist: "Marina Blue",   genre: "Pop",        url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3" },
  { id: 9,  title: "City Lights",        artist: "Metro Soul",    genre: "Hip-Hop",    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3" },
  { id: 10, title: "Desert Rose",        artist: "Sahara Nights", genre: "World",      url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3" },
  { id: 11, title: "Gravity",            artist: "Orbit Nine",    genre: "Electronic", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-11.mp3" },
  { id: 12, title: "Velvet Sky",         artist: "Aurora Lane",   genre: "R&B",        url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-12.mp3" },
  { id: 13, title: "Thunder Road",       artist: "Iron Highway",  genre: "Rock",       url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-13.mp3" },
  { id: 14, title: "Paper Planes",       artist: "Skyline Kids",  genre: "Pop",        url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-14.mp3" },
  { id: 15, title: "Deep Blue",          artist: "Abyssal",       genre: "Ambient",    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-15.mp3" },
  { id: 16, title: "Sunrise Avenue",     artist: "Morning Club",  genre: "Chill",      url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-16.mp3" }
];

/* ---------- CRC32 (for ZIP) ---------- */
const CRC_TABLE = (() => {
  const table = new Int32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    table[n] = c;
  }
  return table;
})();
function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

/* ---------- Minimal ZIP builder (stored, no compression) ---------- */
function dosTimeDate(d = new Date()) {
  const dosTime = ((d.getHours() & 31) << 11) | ((d.getMinutes() & 63) << 5) | ((Math.floor(d.getSeconds() / 2)) & 31);
  const dosDate = (((Math.max(1980, d.getFullYear()) - 1980) & 127) << 9) | (((d.getMonth() + 1) & 15) << 5) | (d.getDate() & 31);
  return { dosTime, dosDate };
}
function buildZip(files) {
  // files: [{ name: string, data: Buffer }]
  const chunks = [];
  const central = [];
  let offset = 0;
  const { dosTime, dosDate } = dosTimeDate();
  for (const f of files) {
    const nameBuf = Buffer.from(f.name, "utf8");
    const crc = crc32(f.data);
    const local = Buffer.alloc(30);
    local.writeUInt32LE(0x04034b50, 0);
    local.writeUInt16LE(20, 4);      // version needed
    local.writeUInt16LE(0x0800, 6);  // UTF-8 flag
    local.writeUInt16LE(0, 8);       // method: stored
    local.writeUInt16LE(dosTime, 10);
    local.writeUInt16LE(dosDate, 12);
    local.writeUInt32LE(crc, 14);
    local.writeUInt32LE(f.data.length, 18);
    local.writeUInt32LE(f.data.length, 22);
    local.writeUInt16LE(nameBuf.length, 26);
    local.writeUInt16LE(0, 28);
    chunks.push(local, nameBuf, f.data);

    const cen = Buffer.alloc(46);
    cen.writeUInt32LE(0x02014b50, 0);
    cen.writeUInt16LE(20, 4);
    cen.writeUInt16LE(20, 6);
    cen.writeUInt16LE(0x0800, 8);
    cen.writeUInt16LE(0, 10);
    cen.writeUInt16LE(dosTime, 12);
    cen.writeUInt16LE(dosDate, 14);
    cen.writeUInt32LE(crc, 16);
    cen.writeUInt32LE(f.data.length, 20);
    cen.writeUInt32LE(f.data.length, 24);
    cen.writeUInt16LE(nameBuf.length, 28);
    cen.writeUInt16LE(0, 30); // extra
    cen.writeUInt16LE(0, 32); // comment
    cen.writeUInt16LE(0, 34); // disk
    cen.writeUInt16LE(0, 36); // internal attrs
    cen.writeUInt32LE(0, 38); // external attrs
    cen.writeUInt32LE(offset, 42);
    central.push(cen, nameBuf);

    offset += 30 + nameBuf.length + f.data.length;
  }
  const centralSize = central.reduce((s, b) => s + b.length, 0);
  const end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50, 0);
  end.writeUInt16LE(0, 4);
  end.writeUInt16LE(0, 6);
  end.writeUInt16LE(files.length, 8);
  end.writeUInt16LE(files.length, 10);
  end.writeUInt32LE(centralSize, 12);
  end.writeUInt32LE(offset, 16);
  end.writeUInt16LE(0, 20);
  return Buffer.concat([...chunks, ...central, end]);
}

/* ---------- Fetch helper ---------- */
function fetchBuffer(url, redirects = 0) {
  return new Promise((resolve, reject) => {
    if (redirects > 5) return reject(new Error("too many redirects"));
    https.get(url, { headers: { "User-Agent": "Muzik/1.0" } }, (res) => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        res.resume();
        return resolve(fetchBuffer(res.headers.location, redirects + 1));
      }
      if (res.statusCode !== 200) {
        res.resume();
        return reject(new Error("HTTP " + res.statusCode + " for " + url));
      }
      const chunks = [];
      res.on("data", (c) => chunks.push(c));
      res.on("end", () => resolve(Buffer.concat(chunks)));
      res.on("error", reject);
    }).on("error", reject);
  });
}

function fileName(t) { return `${t.artist} - ${t.title}.mp3`; }

/* ---------- Static file serving ---------- */
const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".mp3": "audio/mpeg",
  ".zip": "application/zip"
};

function serveStatic(req, res, pathname) {
  let filePath = pathname === "/" ? "/index.html" : pathname;
  filePath = path.normalize(path.join(ROOT, filePath));
  if (!filePath.startsWith(ROOT)) { res.writeHead(403); return res.end("Forbidden"); }
  fs.readFile(filePath, (err, data) => {
    if (err) { res.writeHead(404, { "Content-Type": "text/plain" }); return res.end("Not found"); }
    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, { "Content-Type": MIME[ext] || "application/octet-stream", "Cache-Control": "no-cache" });
    res.end(data);
  });
}

/* ---------- Server ---------- */
const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://localhost:${PORT}`);
  const pathname = url.pathname;

  // CORS (harmless, helps if embedded elsewhere)
  res.setHeader("Access-Control-Allow-Origin", "*");

  if (pathname === "/api/download") {
    const id = parseInt(url.searchParams.get("id"), 10);
    const track = TRACKS.find((t) => t.id === id);
    if (!track) { res.writeHead(404, { "Content-Type": "application/json" }); return res.end(JSON.stringify({ error: "Track not found" })); }
    try {
      const buf = await fetchBuffer(track.url);
      res.writeHead(200, {
        "Content-Type": "audio/mpeg",
        "Content-Disposition": `attachment; filename="${fileName(track).replace(/"/g, "")}"`,
        "Content-Length": buf.length,
        "Cache-Control": "no-store"
      });
      res.end(buf);
    } catch (e) {
      res.writeHead(502, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ error: "Failed to fetch audio", detail: String(e.message || e) }));
    }
    return;
  }

  if (pathname === "/api/download-all") {
    try {
      const playlist = "Muzik — All Music Playlist\n" + "=".repeat(28) + "\n\n" +
        TRACKS.map((t, i) => `${i + 1}. ${t.artist} - ${t.title} (${t.genre})`).join("\n") + "\n";
      const files = [{ name: "muzik-all-music/playlist.txt", data: Buffer.from(playlist, "utf8") }];
      // Fetch in parallel; collect what succeeds.
      const results = await Promise.all(
        TRACKS.map(async (t) => {
          try {
            const buf = await fetchBuffer(t.url);
            return { name: `muzik-all-music/${fileName(t)}`, data: buf };
          } catch (e) {
            console.error(`Failed to fetch ${t.title}:`, e.message);
            return null;
          }
        })
      );
      for (const f of results) if (f) files.push(f);
      if (files.length <= 1) throw new Error("No tracks could be fetched");
      const zip = buildZip(files);
      res.writeHead(200, {
        "Content-Type": "application/zip",
        "Content-Disposition": 'attachment; filename="muzik-all-music.zip"',
        "Content-Length": zip.length,
        "Cache-Control": "no-store"
      });
      res.end(zip);
    } catch (e) {
      res.writeHead(502, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ error: "Failed to build ZIP", detail: String(e.message || e) }));
    }
    return;
  }

  if (pathname === "/api/tracks") {
    res.writeHead(200, { "Content-Type": "application/json" });
    return res.end(JSON.stringify(TRACKS));
  }

  serveStatic(req, res, pathname);
});

server.listen(PORT, "0.0.0.0", () => {
  console.log(`🎵 Muzik running at http://0.0.0.0:${PORT}`);
  console.log(`   Download all: http://0.0.0.0:${PORT}/api/download-all`);
});
