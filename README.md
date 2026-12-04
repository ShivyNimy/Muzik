# 🎵 Muzik — All Music, Free Downloads

🌐 **Live Site:** https://muzik-bice.vercel.app

A music library website where **all music is available in one place**: browse the full catalog, play any song instantly, **download the specific songs you want** (individually or by selecting multiple tracks into a custom ZIP), or **download all music at once** as a single ZIP archive.

## ✨ Features

- 🎧 **Full library** — 36 original stereo MP3 tracks across 15 genres (Drift Phonk, Aggressive Phonk, Brazilian Phonk, Chill Phonk, Pop, Hip-Hop, R&B, Dance, Indie, Rock, Electronic, Synthwave, Chill, Ambient, World) with bespoke SVG album art and a one-click **🔥 All Phonk** filter
- ▶️ **Built-in player & synced lyrics** — play/pause, next/prev, shuffle, repeat, HTTP Range seek/scrubbing, volume, queue (“Up Next”), live Web Audio frequency visualizer, and interactive synced lyrics drawer (click any line to seek, copy, or download `.txt` / `.lrc`)
- ⬇️ **Download any song** — every track card, queue row, and the player bar has a one-click **⬇️ MP3** download button
- ☑️ **Select & download what you want** — check multiple songs and download them together as `muzik-selected-music.zip` (with `.txt` & `.m3u` playlists + `lyrics/`)
- 📦 **Download All** — one click packs the **entire library** into `muzik-all-music.zip` with a live progress bar (plus a built-in zero-dependency browser ZIP fallback for static hosting)
- 🔍 **Search, genre filters, sorting** (title / artist / duration), grid & list views
- ♥ **Favorites** (saved in your browser), keyboard shortcuts (`Space`, `L` for lyrics, `←`/`→`, `Esc`), mobile-friendly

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
3. Deploy — the `api/` serverless functions and static `tracks/` + `covers/` assets work seamlessly

## 📡 API

| Endpoint | Description |
|---|---|
| `GET /api/tracks` | Track catalog as JSON |
| `GET /api/lyrics?id=1` | Synced &amp; formatted lyrics for a track |
| `GET /api/download?id=1` | Download a single track as MP3 |
| `GET /api/download-selected?ids=1,3,5` | Download selected tracks as a ZIP |
| `GET /api/download-all` | Download the full library as a ZIP |

## 📁 Project structure

```
public/
  index.html    — page markup
  styles.css    — styling (dark theme, responsive, selection bar, lyrics drawer, player)
  app.js        — library, multi-select, player, lyrics, visualizer & browser ZIP fallback
  tracks/       — 36 stereo MP3 music files
  covers/       — 36 SVG album covers
server.js       — local Node server (HTTP Range streaming + download & lyrics APIs)
api/            — Vercel serverless functions (tracks, lyrics, download, download-selected, download-all)
lib/            — shared track catalog, lyrics, & ZIP builder
vercel.json     — Vercel config
```
