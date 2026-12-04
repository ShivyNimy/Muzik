/* Vercel serverless: GET /api/download-all — ZIP of the entire library */
const { TRACKS, fileName } = require("../lib/tracks");
const { buildZip } = require("../lib/zip");
const { fetchBuffer } = require("../lib/fetchBuffer");

module.exports = async (req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  try {
    const playlist =
      "Muzik — All Music Playlist\n" +
      "=".repeat(28) +
      "\n\n" +
      TRACKS.map((t, i) => `${i + 1}. ${t.artist} - ${t.title} (${t.genre})`).join("\n") +
      "\n";
    const files = [{ name: "muzik-all-music/playlist.txt", data: Buffer.from(playlist, "utf8") }];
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
    res.setHeader("Content-Type", "application/zip");
    res.setHeader("Content-Disposition", 'attachment; filename="muzik-all-music.zip"');
    res.setHeader("Content-Length", zip.length);
    res.setHeader("Cache-Control", "no-store");
    res.end(zip);
  } catch (e) {
    res.statusCode = 502;
    res.json({ error: "Failed to build ZIP", detail: String(e.message || e) });
  }
};
