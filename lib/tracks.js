/* Shared track catalog (keep in sync with app.js + server.js) */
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

function fileName(t) { return `${t.artist} - ${t.title}.mp3`; }

module.exports = { TRACKS, fileName };
