# 🎵 Muzik — All Music, Free Downloads

🌐 **Live Site:** https://muzik-bice.vercel.app

A music library website where **all music is available in one place**: browse the full catalog, stream full-length studio songs instantly, **download the specific songs you want** (individually or by selecting multiple tracks into a custom ZIP), or **download all music at once** as a single ZIP archive.

## ✨ Features

- 🎧 **Full studio library** — 30 full-length stereo MP3 tracks (68+ minutes of real music) across 15 genres (Drift Phonk, Aggressive Phonk, Brazilian Phonk, Chill Phonk, Pop, Hip-Hop, R&amp;B, Dance, Indie, Rock, Electronic, Synthwave, Chill, Ambient, World) with bespoke SVG album art plus **🔥 All Phonk** and **🎤 Vocals** quick filters
- ▶️ **Built-in player &amp; synced lyrics** — play/pause, next/prev, shuffle, repeat, HTTP Range seek/scrubbing, volume, queue (“Up Next”), live Web Audio frequency visualizer, verbatim timestamp-synced lyrics on English vocal songs (NEFFEX), and real beat timelines on instrumentals (click any line to seek, copy, or download `.txt` / `.lrc`)
- ⬇️ **Download any song** — every track card, queue row, and the player bar has a one-click **⬇️ MP3** download button
- ☑️ **Select &amp; download what you want** — check multiple songs and download them together as `muzik-selected-music.zip` (with `.txt` &amp; `.m3u` playlists + `lyrics/`)
- 📦 **Download All** — one click packs the **entire library** into `muzik-all-music.zip` with a live progress bar (plus a built-in zero-dependency browser ZIP fallback for Vercel serverless limits)
- 🔍 **Search, genre filters, sorting** (title / artist / duration), grid &amp; list views
- ♥ **Favorites** (saved in your browser), keyboard shortcuts (`Space`, `L` for lyrics, `←`/`→`, `Esc`), mobile-friendly

## 🎼 Audio & Attribution

- **Bespoke Phonk Productions (Tracks 1–5):** Original multi-stem studio mixes &amp; masters arranged from free studio drum/808/cowbell/synth packs (`TizWildin-Obsidian`, `TizWildin-Chroma`, `Free-Future-Bass-Producer-Kit`, `Phonk_Producer_Toolkit`).
- **YouTube Audio Library (Tracks 6–23, 29):** Full studio releases including NEFFEX (*Born a Rockstar*, *Manifest It*, *No Turning Back*, *Go Down Swinging*, *Til I Hear'em Say*, *Free Me*), Cxdy, JVNA, Patrick Patrikios, Cheel, Anno Domini Beats, SefChol, Density &amp; Time, Eveningland, RKVC, and Konrad OldMoney.
- **CC0 / Creative Commons / Pixabay (Tracks 24–28, 30):** Bryan Teoh (*Bar Brawl*, CC0 1.0), Alexander Nakarada (*Celebration*, CC0 1.0), Rafael Krux (*Black Knight*, CC0 1.0), Purrple Cat (*Storm Clouds*, CC BY-SA 3.0), FASSounds (*Lofi Study*), Roman Belov (*Spirit Blossom*).

## 🚀 Run locally

```bash
npm start
# open http://localhost:3000
```

No dependencies needed — the server uses only Node.js built-ins (Node ≥ 18).

## ☁️ Deploy on Vercel & OpenRouter AI DJ

1. Push to GitHub and import the repo at [vercel.com/new](https://vercel.com/new) (Framework: **Other** / `eleventy` with output `public`)
2. To enable the built-in **✨ AI DJ (OpenRouter)** mix builder, model fetcher, and lyric breakdown, add this Environment Variable in **Vercel Project Settings → Environment Variables**:
   - **`OPENROUTER_API_KEY`** = your OpenRouter secret key (`sk-or-v1-...`)
   - **`OPENROUTER_MODEL`** *(optional)* = defaults to `openrouter/free`
3. Redeploy after adding the variable.

## 📡 API

| Endpoint | Description |
|---|---|
| `GET /api/tracks` | Track catalog as JSON |
| `GET /api/lyrics?id=9` | Synced lyrics / beat map for a track |
| `GET /api/download?id=1` | Download a single track as MP3 |
| `GET /api/download-selected?ids=1,9,10` | Download selected tracks as a ZIP |
| `GET /api/download-all` | Download the full library as a ZIP |
| `GET /api/openrouter?action=status` | Check `OPENROUTER_API_KEY` status & key limits |
| `GET /api/openrouter?action=models` | Fetch live available models from OpenRouter |
| `POST /api/openrouter` | Generate AI DJ mixes (`mode: "recommend"`), track breakdowns (`mode: "explain"`), or chat (`mode: "chat"`) |

## 📁 Project structure

```
public/
  index.html    — page markup
  styles.css    — styling (dark theme, responsive, selection bar, lyrics drawer, player)
  app.js        — library, multi-select, player, lyrics, visualizer & browser ZIP fallback
  tracks/       — 30 full-length stereo MP3 music files
  covers/       — 30 SVG album covers
server.js       — local Node server (HTTP Range streaming + download & lyrics APIs)
api/            — Vercel serverless functions (tracks, lyrics, download, download-selected, download-all)
lib/            — shared track catalog, lyrics, & ZIP builder
vercel.json     — Vercel config
```
