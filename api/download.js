/* Vercel serverless: GET /api/download?id=1 — download a single MP3 */
const fs = require("fs").promises;
const { TRACKS, fileName, trackFilePath } = require("../lib/tracks");

module.exports = async (req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  const id = parseInt(req.query.id, 10);
  const track = TRACKS.find((t) => t.id === id);
  if (!track) {
    res.statusCode = 404;
    return res.json({ error: "Track not found" });
  }
  try {
    const buf = await fs.readFile(trackFilePath(process.cwd(), track));
    const dlName = fileName(track).replace(/"/g, "");
    res.setHeader("Content-Type", "audio/mpeg");
    res.setHeader("Content-Disposition", `attachment; filename="${dlName}"; filename*=UTF-8''${encodeURIComponent(dlName)}`);
    res.setHeader("Content-Length", buf.length);
    res.setHeader("Cache-Control", "no-store");
    res.end(buf);
  } catch (e) {
    res.statusCode = 500;
    res.json({ error: "Failed to read track", detail: String(e.message || e) });
  }
};
