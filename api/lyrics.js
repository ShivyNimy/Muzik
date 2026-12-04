/* Vercel serverless: GET /api/lyrics?id=1 — synced lyrics or instrumental timeline */
const { TRACKS } = require("../lib/tracks");
const { LYRICS, formatLyricsTxt, formatLyricsLrc } = require("../lib/lyrics");

module.exports = (req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  const id = parseInt(req.query.id, 10);
  const track = TRACKS.find((t) => t.id === id);
  if (!track) {
    res.statusCode = 404;
    return res.json({ error: "Track not found" });
  }
  const lines = LYRICS[track.id] || [];
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "public, max-age=3600");
  res.json({
    id: track.id,
    title: track.title,
    artist: track.artist,
    genre: track.genre,
    vocals: Boolean(track.vocals),
    lines,
    text: formatLyricsTxt(track, lines),
    lrc: formatLyricsLrc(track, lines)
  });
};
