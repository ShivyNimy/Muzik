/* Shared track catalog (used by server.js and Vercel api/ functions) */
const path = require("path");

const TRACKS = [
  {
    "id": 1,
    "title": "Tokyo Driftin'",
    "artist": "KAZE",
    "genre": "Drift Phonk",
    "duration": 67,
    "size": 800312,
    "file": "01-tokyo-driftin.mp3",
    "url": "/tracks/01-tokyo-driftin.mp3",
    "cover": "/covers/01-tokyo-driftin.svg",
    "vocals": false,
    "license": "Original Multi-Stem Production (Free Studio Stems)"
  },
  {
    "id": 2,
    "title": "Nightmare Cowbell",
    "artist": "HXDES",
    "genre": "Aggressive Phonk",
    "duration": 62,
    "size": 743249,
    "file": "02-nightmare-cowbell.mp3",
    "url": "/tracks/02-nightmare-cowbell.mp3",
    "cover": "/covers/02-nightmare-cowbell.svg",
    "vocals": false,
    "license": "Original Multi-Stem Production (Free Studio Stems)"
  },
  {
    "id": 3,
    "title": "Montagem Velocity",
    "artist": "MC PULSE",
    "genre": "Brazilian Phonk",
    "duration": 69,
    "size": 825415,
    "file": "03-montagem-velocity.mp3",
    "url": "/tracks/03-montagem-velocity.mp3",
    "cover": "/covers/03-montagem-velocity.svg",
    "vocals": false,
    "license": "Original Multi-Stem Production (Free Studio Stems)"
  },
  {
    "id": 4,
    "title": "Baile Underground",
    "artist": "DJ KRONOS",
    "genre": "Brazilian Phonk",
    "duration": 68,
    "size": 812444,
    "file": "04-baile-underground.mp3",
    "url": "/tracks/04-baile-underground.mp3",
    "cover": "/covers/04-baile-underground.svg",
    "vocals": false,
    "license": "Original Multi-Stem Production (Free Studio Stems)"
  },
  {
    "id": 5,
    "title": "Midnight Rain Phonk",
    "artist": "SHADE",
    "genre": "Chill Phonk",
    "duration": 67,
    "size": 806378,
    "file": "05-midnight-rain-phonk.mp3",
    "url": "/tracks/05-midnight-rain-phonk.mp3",
    "cover": "/covers/05-midnight-rain-phonk.svg",
    "vocals": false,
    "license": "Original Multi-Stem Production (Free Studio Stems)"
  },
  {
    "id": 6,
    "title": "Turbo",
    "artist": "Cxdy",
    "genre": "Drift Phonk",
    "duration": 167,
    "size": 1671068,
    "file": "06-turbo.mp3",
    "url": "/tracks/06-turbo.mp3",
    "cover": "/covers/06-turbo.svg",
    "vocals": false,
    "license": "YouTube Audio Library"
  },
  {
    "id": 7,
    "title": "Rage",
    "artist": "Cxdy",
    "genre": "Aggressive Phonk",
    "duration": 126,
    "size": 1262067,
    "file": "07-rage.mp3",
    "url": "/tracks/07-rage.mp3",
    "cover": "/covers/07-rage.svg",
    "vocals": false,
    "license": "YouTube Audio Library"
  },
  {
    "id": 8,
    "title": "Phantom",
    "artist": "Density & Time",
    "genre": "Chill Phonk",
    "duration": 181,
    "size": 1809110,
    "file": "08-phantom.mp3",
    "url": "/tracks/08-phantom.mp3",
    "cover": "/covers/08-phantom.svg",
    "vocals": false,
    "license": "YouTube Audio Library"
  },
  {
    "id": 9,
    "title": "Born a Rockstar",
    "artist": "NEFFEX",
    "genre": "Hip-Hop",
    "duration": 205,
    "size": 2054507,
    "file": "09-born-a-rockstar.mp3",
    "url": "/tracks/09-born-a-rockstar.mp3",
    "cover": "/covers/09-born-a-rockstar.svg",
    "vocals": true,
    "license": "YouTube Audio Library / NEFFEX"
  },
  {
    "id": 10,
    "title": "Manifest It",
    "artist": "NEFFEX",
    "genre": "Hip-Hop",
    "duration": 187,
    "size": 1872157,
    "file": "10-manifest-it.mp3",
    "url": "/tracks/10-manifest-it.mp3",
    "cover": "/covers/10-manifest-it.svg",
    "vocals": true,
    "license": "YouTube Audio Library / NEFFEX"
  },
  {
    "id": 11,
    "title": "No Turning Back",
    "artist": "NEFFEX",
    "genre": "Rock",
    "duration": 156,
    "size": 1563330,
    "file": "11-no-turning-back.mp3",
    "url": "/tracks/11-no-turning-back.mp3",
    "cover": "/covers/11-no-turning-back.svg",
    "vocals": true,
    "license": "YouTube Audio Library / NEFFEX"
  },
  {
    "id": 12,
    "title": "Go Down Swinging",
    "artist": "NEFFEX",
    "genre": "Rock",
    "duration": 179,
    "size": 1790719,
    "file": "12-go-down-swinging.mp3",
    "url": "/tracks/12-go-down-swinging.mp3",
    "cover": "/covers/12-go-down-swinging.svg",
    "vocals": true,
    "license": "YouTube Audio Library / NEFFEX"
  },
  {
    "id": 13,
    "title": "Til I Hear'em Say",
    "artist": "NEFFEX",
    "genre": "Pop",
    "duration": 145,
    "size": 1448738,
    "file": "13-til-i-hearem-say.mp3",
    "url": "/tracks/13-til-i-hearem-say.mp3",
    "cover": "/covers/13-til-i-hearem-say.svg",
    "vocals": true,
    "license": "YouTube Audio Library / NEFFEX"
  },
  {
    "id": 14,
    "title": "Free Me",
    "artist": "NEFFEX",
    "genre": "Electronic",
    "duration": 138,
    "size": 1379182,
    "file": "14-free-me.mp3",
    "url": "/tracks/14-free-me.mp3",
    "cover": "/covers/14-free-me.svg",
    "vocals": true,
    "license": "YouTube Audio Library / NEFFEX"
  },
  {
    "id": 15,
    "title": "Drop",
    "artist": "Anno Domini Beats",
    "genre": "Hip-Hop",
    "duration": 180,
    "size": 1803696,
    "file": "15-drop.mp3",
    "url": "/tracks/15-drop.mp3",
    "cover": "/covers/15-drop.svg",
    "vocals": false,
    "license": "YouTube Audio Library"
  },
  {
    "id": 16,
    "title": "Animal Beast",
    "artist": "SefChol",
    "genre": "Hip-Hop",
    "duration": 180,
    "size": 1801890,
    "file": "16-animal-beast.mp3",
    "url": "/tracks/16-animal-beast.mp3",
    "cover": "/covers/16-animal-beast.svg",
    "vocals": false,
    "license": "YouTube Audio Library"
  },
  {
    "id": 17,
    "title": "Love Aside",
    "artist": "Patrick Patrikios",
    "genre": "R&B",
    "duration": 171,
    "size": 1708926,
    "file": "17-love-aside.mp3",
    "url": "/tracks/17-love-aside.mp3",
    "cover": "/covers/17-love-aside.svg",
    "vocals": false,
    "license": "YouTube Audio Library"
  },
  {
    "id": 18,
    "title": "Blue Dream",
    "artist": "Cheel",
    "genre": "R&B",
    "duration": 164,
    "size": 1641875,
    "file": "18-blue-dream.mp3",
    "url": "/tracks/18-blue-dream.mp3",
    "cover": "/covers/18-blue-dream.svg",
    "vocals": false,
    "license": "YouTube Audio Library"
  },
  {
    "id": 19,
    "title": "Stars",
    "artist": "JVNA",
    "genre": "Pop",
    "duration": 123,
    "size": 1232854,
    "file": "19-stars.mp3",
    "url": "/tracks/19-stars.mp3",
    "cover": "/covers/19-stars.svg",
    "vocals": false,
    "license": "YouTube Audio Library"
  },
  {
    "id": 20,
    "title": "Demon",
    "artist": "JVNA",
    "genre": "Dance",
    "duration": 156,
    "size": 1563308,
    "file": "20-demon.mp3",
    "url": "/tracks/20-demon.mp3",
    "cover": "/covers/20-demon.svg",
    "vocals": false,
    "license": "YouTube Audio Library"
  },
  {
    "id": 21,
    "title": "Just Dance",
    "artist": "Patrick Patrikios",
    "genre": "Dance",
    "duration": 158,
    "size": 1583885,
    "file": "21-just-dance.mp3",
    "url": "/tracks/21-just-dance.mp3",
    "cover": "/covers/21-just-dance.svg",
    "vocals": false,
    "license": "YouTube Audio Library"
  },
  {
    "id": 22,
    "title": "Hyperspeed",
    "artist": "Eveningland",
    "genre": "Electronic",
    "duration": 108,
    "size": 1086586,
    "file": "22-hyperspeed.mp3",
    "url": "/tracks/22-hyperspeed.mp3",
    "cover": "/covers/22-hyperspeed.svg",
    "vocals": false,
    "license": "YouTube Audio Library"
  },
  {
    "id": 23,
    "title": "Summer of 1984",
    "artist": "RKVC",
    "genre": "Synthwave",
    "duration": 149,
    "size": 1495226,
    "file": "23-summer-of-1984.mp3",
    "url": "/tracks/23-summer-of-1984.mp3",
    "cover": "/covers/23-summer-of-1984.svg",
    "vocals": false,
    "license": "YouTube Audio Library"
  },
  {
    "id": 24,
    "title": "Lofi Study",
    "artist": "FASSounds",
    "genre": "Chill",
    "duration": 147,
    "size": 1475400,
    "file": "24-lofi-study.mp3",
    "url": "/tracks/24-lofi-study.mp3",
    "cover": "/covers/24-lofi-study.svg",
    "vocals": false,
    "license": "Pixabay Music License"
  },
  {
    "id": 25,
    "title": "Storm Clouds",
    "artist": "Purrple Cat",
    "genre": "Chill",
    "duration": 156,
    "size": 1566579,
    "file": "25-storm-clouds.mp3",
    "url": "/tracks/25-storm-clouds.mp3",
    "cover": "/covers/25-storm-clouds.svg",
    "vocals": false,
    "license": "CC BY-SA 3.0"
  },
  {
    "id": 26,
    "title": "Spirit Blossom",
    "artist": "Roman Belov",
    "genre": "Chill",
    "duration": 108,
    "size": 1083341,
    "file": "26-spirit-blossom.mp3",
    "url": "/tracks/26-spirit-blossom.mp3",
    "cover": "/covers/26-spirit-blossom.svg",
    "vocals": false,
    "license": "Pixabay Music License"
  },
  {
    "id": 27,
    "title": "Bar Brawl",
    "artist": "Bryan Teoh",
    "genre": "Indie",
    "duration": 123,
    "size": 1228914,
    "file": "27-bar-brawl.mp3",
    "url": "/tracks/27-bar-brawl.mp3",
    "cover": "/covers/27-bar-brawl.svg",
    "vocals": false,
    "license": "CC0 1.0 Public Domain (FreePD)"
  },
  {
    "id": 28,
    "title": "Celebration",
    "artist": "Alexander Nakarada",
    "genre": "Indie",
    "duration": 143,
    "size": 1433258,
    "file": "28-celebration.mp3",
    "url": "/tracks/28-celebration.mp3",
    "cover": "/covers/28-celebration.svg",
    "vocals": false,
    "license": "CC0 1.0 Public Domain (FreePD)"
  },
  {
    "id": 29,
    "title": "Sunset Riddim",
    "artist": "Konrad OldMoney",
    "genre": "World",
    "duration": 93,
    "size": 927311,
    "file": "29-sunset-riddim.mp3",
    "url": "/tracks/29-sunset-riddim.mp3",
    "cover": "/covers/29-sunset-riddim.svg",
    "vocals": false,
    "license": "YouTube Audio Library"
  },
  {
    "id": 30,
    "title": "Black Knight",
    "artist": "Rafael Krux",
    "genre": "Ambient",
    "duration": 142,
    "size": 1425683,
    "file": "30-black-knight.mp3",
    "url": "/tracks/30-black-knight.mp3",
    "cover": "/covers/30-black-knight.svg",
    "vocals": false,
    "license": "CC0 1.0 Public Domain (FreePD)"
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
