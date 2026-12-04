# 🎵 Muzik — All Music, Free Downloads

A music library website where **all music is available in one place**: browse the full catalog, play any song instantly, **download the songs you want**, or **download all music at once** as a single ZIP file.

## ✨ Features

- 🎧 **Full library** — 16 tracks across 10 genres (Electronic, Chill, Pop, Rock, Ambient & more)
- ▶️ **Built-in player** — play/pause, next/prev, shuffle, repeat, seek, volume, queue (“Up Next”)
- ⬇️ **Download any song** — every track card has its own **⬇️ MP3** button
- 📦 **Download All** — one click packs the **entire library** into `muzik-all-music.zip` (with `playlist.txt`), with a live progress bar
- 🔍 **Search, genre filters, sorting** (title / artist / duration), grid & list views
- ♥ **Favorites** (saved in your browser), keyboard shortcuts (`Space`, `←`/`→`), mobile-friendly

## 🚀 Run locally

```bash
npm start
# open http://localhost:3000
```

No dependencies needed — the server uses only Node.js built-ins (Node ≥ 18).

## ☁️ Deploy on Vercel

This repo is Vercel-ready out of the box:

1. Push to GitHub
2. Import the repo at [vercel.com/new](https://vercel.com/new) (Framework: **Other**)
3. Deploy — the `api/` serverless functions power the download endpoints

## 📡 API

| Endpoint | Description |
|---|---|
| `GET /api/download?id=1` | Download a single track as MP3 |
| `GET /api/download-all` | Download the full library as a ZIP |
| `GET /api/tracks` | Track catalog as JSON |

## 🎵 Music source

Audio streams from [SoundHelix](https://www.soundhelix.com/examples/) sample tracks (demo listening). Cover art via [Picsum](https://picsum.photos/).

## 📁 Project structure

```
index.html      — page markup
styles.css      — all styling (dark theme, responsive)
app.js          — library, player & download logic
server.js       — local Node server (static + download APIs)
api/            — Vercel serverless functions (download, download-all)
lib/            — shared track catalog, ZIP builder, fetch helper
vercel.json     — Vercel config
```
