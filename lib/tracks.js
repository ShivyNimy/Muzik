/* Shared track catalog (used by server.js and Vercel api/ functions) */
const path = require("path");

const TRACKS = [
  { id: 1,  title: "Neon Horizons",      artist: "Aria Vale",     genre: "Electronic", duration: 24, size: 289008, file: "01-neon-horizons.mp3",      url: "/tracks/01-neon-horizons.mp3",      cover: "/covers/01-neon-horizons.svg" },
  { id: 2,  title: "Midnight Drive",     artist: "KAIRO",         genre: "Synthwave",  duration: 23, size: 276912, file: "02-midnight-drive.mp3",     url: "/tracks/02-midnight-drive.mp3",     cover: "/covers/02-midnight-drive.svg" },
  { id: 3,  title: "Golden Hour",        artist: "Luna Waves",    genre: "Chill",      duration: 23, size: 272160, file: "03-golden-hour.mp3",        url: "/tracks/03-golden-hour.mp3",        cover: "/covers/03-golden-hour.svg" },
  { id: 4,  title: "Echoes in the Rain", artist: "The Wanderers", genre: "Indie",      duration: 25, size: 298080, file: "04-echoes-in-the-rain.mp3", url: "/tracks/04-echoes-in-the-rain.mp3", cover: "/covers/04-echoes-in-the-rain.svg" },
  { id: 5,  title: "Pulse",              artist: "NOVA",          genre: "Dance",      duration: 23, size: 280368, file: "05-pulse.mp3",              url: "/tracks/05-pulse.mp3",              cover: "/covers/05-pulse.svg" },
  { id: 6,  title: "Silent Stars",       artist: "Celeste",       genre: "Ambient",    duration: 27, size: 321408, file: "06-silent-stars.mp3",       url: "/tracks/06-silent-stars.mp3",       cover: "/covers/06-silent-stars.svg" },
  { id: 7,  title: "Fire & Ice",         artist: "Blaze Theory",  genre: "Rock",       duration: 23, size: 276048, file: "07-fire-and-ice.mp3",       url: "/tracks/07-fire-and-ice.mp3",       cover: "/covers/07-fire-and-ice.svg" },
  { id: 8,  title: "Ocean Breeze",       artist: "Marina Blue",   genre: "Pop",        duration: 21, size: 258336, file: "08-ocean-breeze.mp3",       url: "/tracks/08-ocean-breeze.mp3",       cover: "/covers/08-ocean-breeze.svg" },
  { id: 9,  title: "City Lights",        artist: "Metro Soul",    genre: "Hip-Hop",    duration: 22, size: 260496, file: "09-city-lights.mp3",        url: "/tracks/09-city-lights.mp3",        cover: "/covers/09-city-lights.svg" },
  { id: 10, title: "Desert Rose",        artist: "Sahara Nights", genre: "World",      duration: 24, size: 287280, file: "10-desert-rose.mp3",        url: "/tracks/10-desert-rose.mp3",        cover: "/covers/10-desert-rose.svg" },
  { id: 11, title: "Gravity",            artist: "Orbit Nine",    genre: "Electronic", duration: 25, size: 298080, file: "11-gravity.mp3",            url: "/tracks/11-gravity.mp3",            cover: "/covers/11-gravity.svg" },
  { id: 12, title: "Velvet Sky",         artist: "Aurora Lane",   genre: "R&B",        duration: 24, size: 284688, file: "12-velvet-sky.mp3",         url: "/tracks/12-velvet-sky.mp3",         cover: "/covers/12-velvet-sky.svg" },
  { id: 13, title: "Thunder Road",       artist: "Iron Highway",  genre: "Rock",       duration: 22, size: 264384, file: "13-thunder-road.mp3",       url: "/tracks/13-thunder-road.mp3",       cover: "/covers/13-thunder-road.svg" },
  { id: 14, title: "Paper Planes",       artist: "Skyline Kids",  genre: "Pop",        duration: 20, size: 246240, file: "14-paper-planes.mp3",       url: "/tracks/14-paper-planes.mp3",       cover: "/covers/14-paper-planes.svg" },
  { id: 15, title: "Deep Blue",          artist: "Abyssal",       genre: "Ambient",    duration: 28, size: 339552, file: "15-deep-blue.mp3",          url: "/tracks/15-deep-blue.mp3",          cover: "/covers/15-deep-blue.svg" },
  { id: 16, title: "Sunrise Avenue",     artist: "Morning Club",  genre: "Chill",      duration: 26, size: 310176, file: "16-sunrise-avenue.mp3",     url: "/tracks/16-sunrise-avenue.mp3",     cover: "/covers/16-sunrise-avenue.svg" }
];

function fileName(t) {
  return `${t.artist} - ${t.title}.mp3`.replace(/[<>:"/\\|?*]/g, "_");
}

function trackFilePath(rootDir, track) {
  return path.join(rootDir, "public", "tracks", track.file);
}

function buildPlaylistTxt(tracks, heading = "Muzik — Music Playlist") {
  return (
    heading + "\n" +
    "=".repeat(heading.length) + "\n\n" +
    tracks.map((t, i) => `${i + 1}. ${t.artist} - ${t.title} [${t.genre}] (${t.duration}s)`).join("\n") +
    "\n"
  );
}

function buildPlaylistM3u(tracks) {
  return (
    "#EXTM3U\n" +
    tracks.map((t) => `#EXTINF:${t.duration},${t.artist} - ${t.title}\n${fileName(t)}`).join("\n") +
    "\n"
  );
}

module.exports = { TRACKS, fileName, trackFilePath, buildPlaylistTxt, buildPlaylistM3u };
