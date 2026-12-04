/* Vercel serverless: GET /api/download-all — ZIP of the entire library + lyrics */
const fs = require("fs").promises;
const { TRACKS, fileName, trackFilePath, buildPlaylistTxt, buildPlaylistM3u } = require("../lib/tracks");
const { LYRICS, formatLyricsTxt } = require("../lib/lyrics");
const { buildZip } = require("../lib/zip");

module.exports = async (req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  const estimatedBytes = TRACKS.reduce((sum, t) => sum + (t.size || 0), 0);
  if (process.env.VERCEL && estimatedBytes > 4 * 1024 * 1024) {
    res.statusCode = 413;
    return res.json({ error: "ZIP exceeds Vercel 4.5 MB response limit", useBrowserZip: true, estimatedBytes });
  }
  try {
    const folder = "muzik-all-music";
    const files = [
      { name: `${folder}/playlist.txt`, data: Buffer.from(buildPlaylistTxt(TRACKS, "Muzik — All Music Playlist"), "utf8") },
      { name: `${folder}/playlist.m3u`, data: Buffer.from(buildPlaylistM3u(TRACKS), "utf8") }
    ];
    for (const t of TRACKS) {
      const data = await fs.readFile(trackFilePath(process.cwd(), t));
      files.push({ name: `${folder}/${fileName(t)}`, data });
      const lines = LYRICS[t.id];
      if (lines) {
        files.push({
          name: `${folder}/lyrics/${fileName(t).replace(/\.mp3$/i, ".txt")}`,
          data: Buffer.from(formatLyricsTxt(t, lines), "utf8")
        });
      }
    }
    const zip = buildZip(files);
    res.setHeader("Content-Type", "application/zip");
    res.setHeader("Content-Disposition", 'attachment; filename="muzik-all-music.zip"');
    res.setHeader("Content-Length", zip.length);
    res.setHeader("Cache-Control", "no-store");
    res.end(zip);
  } catch (e) {
    res.statusCode = 500;
    res.json({ error: "Failed to build ZIP", detail: String(e.message || e) });
  }
};
