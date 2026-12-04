/* Vercel serverless: GET /api/download?id=1 — proxy a single MP3 as a download */
const { TRACKS, fileName } = require("../lib/tracks");
const { fetchBuffer } = require("../lib/fetchBuffer");

module.exports = async (req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  const id = parseInt(req.query.id, 10);
  const track = TRACKS.find((t) => t.id === id);
  if (!track) {
    res.statusCode = 404;
    return res.json({ error: "Track not found" });
  }
  try {
    const buf = await fetchBuffer(track.url);
    res.setHeader("Content-Type", "audio/mpeg");
    res.setHeader("Content-Disposition", `attachment; filename="${fileName(track).replace(/"/g, "")}"`);
    res.setHeader("Content-Length", buf.length);
    res.setHeader("Cache-Control", "no-store");
    res.end(buf);
  } catch (e) {
    res.statusCode = 502;
    res.json({ error: "Failed to fetch audio", detail: String(e.message || e) });
  }
};
