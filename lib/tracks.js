/* Shared track catalog (used by server.js and Vercel api/ functions) */
const path = require("path");

const TRACKS = [
  {
    "id": 1,
    "title": "Neon Horizons",
    "artist": "Aria Vale",
    "genre": "Electronic",
    "duration": 16,
    "size": 129216,
    "file": "01-neon-horizons.mp3",
    "url": "/tracks/01-neon-horizons.mp3",
    "cover": "/covers/01-neon-horizons.svg"
  },
  {
    "id": 2,
    "title": "Midnight Drive",
    "artist": "KAIRO",
    "genre": "Synthwave",
    "duration": 14,
    "size": 111936,
    "file": "02-midnight-drive.mp3",
    "url": "/tracks/02-midnight-drive.mp3",
    "cover": "/covers/02-midnight-drive.svg"
  },
  {
    "id": 3,
    "title": "Golden Hour",
    "artist": "Luna Waves",
    "genre": "Chill",
    "duration": 17,
    "size": 136128,
    "file": "03-golden-hour.mp3",
    "url": "/tracks/03-golden-hour.mp3",
    "cover": "/covers/03-golden-hour.svg"
  },
  {
    "id": 4,
    "title": "Echoes in the Rain",
    "artist": "The Wanderers",
    "genre": "Indie",
    "duration": 15,
    "size": 120384,
    "file": "04-echoes-in-the-rain.mp3",
    "url": "/tracks/04-echoes-in-the-rain.mp3",
    "cover": "/covers/04-echoes-in-the-rain.svg"
  },
  {
    "id": 5,
    "title": "Pulse",
    "artist": "NOVA",
    "genre": "Dance",
    "duration": 16,
    "size": 125184,
    "file": "05-pulse.mp3",
    "url": "/tracks/05-pulse.mp3",
    "cover": "/covers/05-pulse.svg"
  },
  {
    "id": 6,
    "title": "Silent Stars",
    "artist": "Celeste",
    "genre": "Ambient",
    "duration": 13,
    "size": 103680,
    "file": "06-silent-stars.mp3",
    "url": "/tracks/06-silent-stars.mp3",
    "cover": "/covers/06-silent-stars.svg"
  },
  {
    "id": 7,
    "title": "Fire & Ice",
    "artist": "Blaze Theory",
    "genre": "Rock",
    "duration": 15,
    "size": 123456,
    "file": "07-fire-and-ice.mp3",
    "url": "/tracks/07-fire-and-ice.mp3",
    "cover": "/covers/07-fire-and-ice.svg"
  },
  {
    "id": 8,
    "title": "Ocean Breeze",
    "artist": "Marina Blue",
    "genre": "Pop",
    "duration": 13,
    "size": 104640,
    "file": "08-ocean-breeze.mp3",
    "url": "/tracks/08-ocean-breeze.mp3",
    "cover": "/covers/08-ocean-breeze.svg"
  },
  {
    "id": 9,
    "title": "City Lights",
    "artist": "Metro Soul",
    "genre": "Hip-Hop",
    "duration": 16,
    "size": 130560,
    "file": "09-city-lights.mp3",
    "url": "/tracks/09-city-lights.mp3",
    "cover": "/covers/09-city-lights.svg"
  },
  {
    "id": 10,
    "title": "Desert Rose",
    "artist": "Sahara Nights",
    "genre": "World",
    "duration": 14,
    "size": 115968,
    "file": "10-desert-rose.mp3",
    "url": "/tracks/10-desert-rose.mp3",
    "cover": "/covers/10-desert-rose.svg"
  },
  {
    "id": 11,
    "title": "Gravity",
    "artist": "Orbit Nine",
    "genre": "Electronic",
    "duration": 17,
    "size": 133248,
    "file": "11-gravity.mp3",
    "url": "/tracks/11-gravity.mp3",
    "cover": "/covers/11-gravity.svg"
  },
  {
    "id": 12,
    "title": "Velvet Sky",
    "artist": "Aurora Lane",
    "genre": "R&B",
    "duration": 17,
    "size": 139200,
    "file": "12-velvet-sky.mp3",
    "url": "/tracks/12-velvet-sky.mp3",
    "cover": "/covers/12-velvet-sky.svg"
  },
  {
    "id": 13,
    "title": "Thunder Road",
    "artist": "Iron Highway",
    "genre": "Rock",
    "duration": 15,
    "size": 118272,
    "file": "13-thunder-road.mp3",
    "url": "/tracks/13-thunder-road.mp3",
    "cover": "/covers/13-thunder-road.svg"
  },
  {
    "id": 14,
    "title": "Paper Planes",
    "artist": "Skyline Kids",
    "genre": "Pop",
    "duration": 12,
    "size": 99648,
    "file": "14-paper-planes.mp3",
    "url": "/tracks/14-paper-planes.mp3",
    "cover": "/covers/14-paper-planes.svg"
  },
  {
    "id": 15,
    "title": "Deep Blue",
    "artist": "Abyssal",
    "genre": "Ambient",
    "duration": 13,
    "size": 106368,
    "file": "15-deep-blue.mp3",
    "url": "/tracks/15-deep-blue.mp3",
    "cover": "/covers/15-deep-blue.svg"
  },
  {
    "id": 16,
    "title": "Sunrise Avenue",
    "artist": "Morning Club",
    "genre": "Chill",
    "duration": 16,
    "size": 125184,
    "file": "16-sunrise-avenue.mp3",
    "url": "/tracks/16-sunrise-avenue.mp3",
    "cover": "/covers/16-sunrise-avenue.svg"
  },
  {
    "id": 17,
    "title": "Tokyo Driftin'",
    "artist": "RXZOR",
    "genre": "Drift Phonk",
    "duration": 15,
    "size": 120000,
    "file": "17-tokyo-driftin.mp3",
    "url": "/tracks/17-tokyo-driftin.mp3",
    "cover": "/covers/17-tokyo-driftin.svg"
  },
  {
    "id": 18,
    "title": "Nightmare Cowbell",
    "artist": "Killa Mane",
    "genre": "Aggressive Phonk",
    "duration": 14,
    "size": 115008,
    "file": "18-nightmare-cowbell.mp3",
    "url": "/tracks/18-nightmare-cowbell.mp3",
    "cover": "/covers/18-nightmare-cowbell.svg"
  },
  {
    "id": 19,
    "title": "Montagem Velocity",
    "artist": "MC Veloce",
    "genre": "Brazilian Phonk",
    "duration": 15,
    "size": 123456,
    "file": "19-montagem-velocity.mp3",
    "url": "/tracks/19-montagem-velocity.mp3",
    "cover": "/covers/19-montagem-velocity.svg"
  },
  {
    "id": 20,
    "title": "Shadow Racer",
    "artist": "Ghostline",
    "genre": "Drift Phonk",
    "duration": 15,
    "size": 118272,
    "file": "20-shadow-racer.mp3",
    "url": "/tracks/20-shadow-racer.mp3",
    "cover": "/covers/20-shadow-racer.svg"
  },
  {
    "id": 21,
    "title": "Baile Underground",
    "artist": "DJ Trovao",
    "genre": "Brazilian Phonk",
    "duration": 16,
    "size": 125184,
    "file": "21-baile-underground.mp3",
    "url": "/tracks/21-baile-underground.mp3",
    "cover": "/covers/21-baile-underground.svg"
  },
  {
    "id": 22,
    "title": "Memphis Tape 99",
    "artist": "Smoke Playa",
    "genre": "Chill Phonk",
    "duration": 16,
    "size": 130560,
    "file": "22-memphis-tape-99.mp3",
    "url": "/tracks/22-memphis-tape-99.mp3",
    "cover": "/covers/22-memphis-tape-99.svg"
  },
  {
    "id": 23,
    "title": "Turbo Overdrive",
    "artist": "DXMON",
    "genre": "Aggressive Phonk",
    "duration": 14,
    "size": 111936,
    "file": "23-turbo-overdrive.mp3",
    "url": "/tracks/23-turbo-overdrive.mp3",
    "cover": "/covers/23-turbo-overdrive.svg"
  },
  {
    "id": 24,
    "title": "Neon Touge",
    "artist": "Akira Drift",
    "genre": "Drift Phonk",
    "duration": 15,
    "size": 121728,
    "file": "24-neon-touge.mp3",
    "url": "/tracks/24-neon-touge.mp3",
    "cover": "/covers/24-neon-touge.svg"
  },
  {
    "id": 25,
    "title": "Favela Pulse",
    "artist": "Kaos BR",
    "genre": "Brazilian Phonk",
    "duration": 15,
    "size": 121728,
    "file": "25-favela-pulse.mp3",
    "url": "/tracks/25-favela-pulse.mp3",
    "cover": "/covers/25-favela-pulse.svg"
  },
  {
    "id": 26,
    "title": "Midnight Rain Phonk",
    "artist": "Velvet Mane",
    "genre": "Chill Phonk",
    "duration": 17,
    "size": 133248,
    "file": "26-midnight-rain-phonk.mp3",
    "url": "/tracks/26-midnight-rain-phonk.mp3",
    "cover": "/covers/26-midnight-rain-phonk.svg"
  },
  {
    "id": 27,
    "title": "Demon Mode",
    "artist": "VXNOM",
    "genre": "Aggressive Phonk",
    "duration": 14,
    "size": 113472,
    "file": "27-demon-mode.mp3",
    "url": "/tracks/27-demon-mode.mp3",
    "cover": "/covers/27-demon-mode.svg"
  },
  {
    "id": 28,
    "title": "Apex Runner",
    "artist": "Nitrous",
    "genre": "Drift Phonk",
    "duration": 15,
    "size": 116544,
    "file": "28-apex-runner.mp3",
    "url": "/tracks/28-apex-runner.mp3",
    "cover": "/covers/28-apex-runner.svg"
  },
  {
    "id": 29,
    "title": "No Mercy Tonight",
    "artist": "Dante & Kira",
    "genre": "Pop",
    "duration": 13,
    "size": 108096,
    "file": "29-no-mercy-tonight.mp3",
    "url": "/tracks/29-no-mercy-tonight.mp3",
    "cover": "/covers/29-no-mercy-tonight.svg"
  },
  {
    "id": 30,
    "title": "Afterhours Call",
    "artist": "Sienna Cross",
    "genre": "R&B",
    "duration": 17,
    "size": 139200,
    "file": "30-afterhours-call.mp3",
    "url": "/tracks/30-afterhours-call.mp3",
    "cover": "/covers/30-afterhours-call.svg"
  },
  {
    "id": 31,
    "title": "Crown & Gold",
    "artist": "King Jay",
    "genre": "Hip-Hop",
    "duration": 16,
    "size": 125184,
    "file": "31-crown-and-gold.mp3",
    "url": "/tracks/31-crown-and-gold.mp3",
    "cover": "/covers/31-crown-and-gold.svg"
  },
  {
    "id": 32,
    "title": "Starlight Fever",
    "artist": "Chloe Vance",
    "genre": "Pop",
    "duration": 17,
    "size": 133248,
    "file": "32-starlight-fever.mp3",
    "url": "/tracks/32-starlight-fever.mp3",
    "cover": "/covers/32-starlight-fever.svg"
  },
  {
    "id": 33,
    "title": "Cold Streets",
    "artist": "London Haze",
    "genre": "Hip-Hop",
    "duration": 15,
    "size": 116544,
    "file": "33-cold-streets.mp3",
    "url": "/tracks/33-cold-streets.mp3",
    "cover": "/covers/33-cold-streets.svg"
  },
  {
    "id": 34,
    "title": "Electric Love",
    "artist": "The Midnight Echo",
    "genre": "Dance",
    "duration": 16,
    "size": 127104,
    "file": "34-electric-love.mp3",
    "url": "/tracks/34-electric-love.mp3",
    "cover": "/covers/34-electric-love.svg"
  },
  {
    "id": 35,
    "title": "Broken Halo",
    "artist": "Evan Brooks",
    "genre": "Indie",
    "duration": 14,
    "size": 115968,
    "file": "35-broken-halo.mp3",
    "url": "/tracks/35-broken-halo.mp3",
    "cover": "/covers/35-broken-halo.svg"
  },
  {
    "id": 36,
    "title": "Runaway Lights",
    "artist": "Maya Sterling",
    "genre": "Electronic",
    "duration": 16,
    "size": 129216,
    "file": "36-runaway-lights.mp3",
    "url": "/tracks/36-runaway-lights.mp3",
    "cover": "/covers/36-runaway-lights.svg"
  }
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
