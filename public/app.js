/* Muzik — library, multi-select, player, visualizer & ZIP/MP3 downloads */
(function () {
  "use strict";

  /* ================= DATA ================= */
  var TRACKS = [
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

  var LYRICS = {
    "1": [
      {
        "t": 0,
        "section": "Intro",
        "text": "[Instrumental] Atmospheric intro — vinyl texture & filtered synth (Drift Phonk)"
      },
      {
        "t": 7,
        "section": "Build-Up",
        "text": "[Snare Roll & Riser] Building tension into the drop"
      },
      {
        "t": 11,
        "section": "Drop 1",
        "text": "[Main Drop] Heavy 808 slide, kick punch & cowbell hook (KAZE)"
      },
      {
        "t": 33,
        "section": "Breakdown",
        "text": "[Breakdown] Half-time atmosphere & rising tension"
      },
      {
        "t": 41,
        "section": "Drop 2",
        "text": "[Double Drop] Full-energy octave cowbell & sidechained sub bass"
      },
      {
        "t": 63,
        "section": "Outro",
        "text": "[Outro] Beat fade-out"
      }
    ],
    "2": [
      {
        "t": 0,
        "section": "Intro",
        "text": "[Instrumental] Atmospheric intro — vinyl texture & filtered synth (Aggressive Phonk)"
      },
      {
        "t": 7,
        "section": "Build-Up",
        "text": "[Snare Roll & Riser] Building tension into the drop"
      },
      {
        "t": 10,
        "section": "Drop 1",
        "text": "[Main Drop] Heavy 808 slide, kick punch & cowbell hook (HXDES)"
      },
      {
        "t": 31,
        "section": "Breakdown",
        "text": "[Breakdown] Half-time atmosphere & rising tension"
      },
      {
        "t": 38,
        "section": "Drop 2",
        "text": "[Double Drop] Full-energy octave cowbell & sidechained sub bass"
      },
      {
        "t": 58,
        "section": "Outro",
        "text": "[Outro] Beat fade-out"
      }
    ],
    "3": [
      {
        "t": 0,
        "section": "Intro",
        "text": "[Instrumental] Atmospheric intro — vinyl texture & filtered synth (Brazilian Phonk)"
      },
      {
        "t": 8,
        "section": "Build-Up",
        "text": "[Snare Roll & Riser] Building tension into the drop"
      },
      {
        "t": 11,
        "section": "Drop 1",
        "text": "[Main Drop] Heavy 808 slide, kick punch & cowbell hook (MC PULSE)"
      },
      {
        "t": 34,
        "section": "Breakdown",
        "text": "[Breakdown] Half-time atmosphere & rising tension"
      },
      {
        "t": 42,
        "section": "Drop 2",
        "text": "[Double Drop] Full-energy octave cowbell & sidechained sub bass"
      },
      {
        "t": 65,
        "section": "Outro",
        "text": "[Outro] Beat fade-out"
      }
    ],
    "4": [
      {
        "t": 0,
        "section": "Intro",
        "text": "[Instrumental] Atmospheric intro — vinyl texture & filtered synth (Brazilian Phonk)"
      },
      {
        "t": 8,
        "section": "Build-Up",
        "text": "[Snare Roll & Riser] Building tension into the drop"
      },
      {
        "t": 11,
        "section": "Drop 1",
        "text": "[Main Drop] Heavy 808 slide, kick punch & cowbell hook (DJ KRONOS)"
      },
      {
        "t": 34,
        "section": "Breakdown",
        "text": "[Breakdown] Half-time atmosphere & rising tension"
      },
      {
        "t": 41,
        "section": "Drop 2",
        "text": "[Double Drop] Full-energy octave cowbell & sidechained sub bass"
      },
      {
        "t": 64,
        "section": "Outro",
        "text": "[Outro] Beat fade-out"
      }
    ],
    "5": [
      {
        "t": 0,
        "section": "Intro",
        "text": "[Instrumental] Atmospheric intro — vinyl texture & filtered synth (Chill Phonk)"
      },
      {
        "t": 11,
        "section": "Build-Up",
        "text": "[Snare Roll & Riser] Building tension into the drop"
      },
      {
        "t": 17,
        "section": "Drop 1",
        "text": "[Main Drop] Heavy 808 slide, kick punch & cowbell hook (SHADE)"
      },
      {
        "t": 39,
        "section": "Breakdown",
        "text": "[Breakdown] Half-time atmosphere & rising tension"
      },
      {
        "t": 45,
        "section": "Drop 2",
        "text": "[Double Drop] Full-energy octave cowbell & sidechained sub bass"
      },
      {
        "t": 61,
        "section": "Outro",
        "text": "[Outro] Beat fade-out"
      }
    ],
    "6": [
      {
        "t": 0,
        "section": "Intro",
        "text": "[Instrumental] Turbo by Cxdy (Drift Phonk)"
      },
      {
        "t": 16,
        "section": "Main Groove",
        "text": "[Full Groove] Main rhythm & instrumentation enters"
      },
      {
        "t": 88,
        "section": "Bridge",
        "text": "[Mid-Track Bridge] Dynamic shift / breakdown section"
      },
      {
        "t": 100,
        "section": "Final Section",
        "text": "[Climax] Full arrangement returns"
      },
      {
        "t": 155,
        "section": "Outro",
        "text": "[Outro] Closing resolution & fade"
      }
    ],
    "7": [
      {
        "t": 0,
        "section": "Intro",
        "text": "[Instrumental] Rage by Cxdy (Aggressive Phonk)"
      },
      {
        "t": 12,
        "section": "Main Groove",
        "text": "[Full Groove] Main rhythm & instrumentation enters"
      },
      {
        "t": 44,
        "section": "Bridge",
        "text": "[Mid-Track Bridge] Dynamic shift / breakdown section"
      },
      {
        "t": 56,
        "section": "Final Section",
        "text": "[Climax] Full arrangement returns"
      },
      {
        "t": 114,
        "section": "Outro",
        "text": "[Outro] Closing resolution & fade"
      }
    ],
    "8": [
      {
        "t": 0,
        "section": "Intro",
        "text": "[Instrumental] Phantom by Density & Time (Chill Phonk)"
      },
      {
        "t": 8,
        "section": "Main Groove",
        "text": "[Full Groove] Main rhythm & instrumentation enters"
      },
      {
        "t": 112,
        "section": "Bridge",
        "text": "[Mid-Track Bridge] Dynamic shift / breakdown section"
      },
      {
        "t": 124,
        "section": "Final Section",
        "text": "[Climax] Full arrangement returns"
      },
      {
        "t": 169,
        "section": "Outro",
        "text": "[Outro] Closing resolution & fade"
      }
    ],
    "9": [
      {
        "t": 8,
        "section": "Intro Hook",
        "text": "I got the cash in the bag, stadium packed"
      },
      {
        "t": 11,
        "section": "Intro Hook",
        "text": "Born a rockstar in this life, gonna live it up"
      },
      {
        "t": 14,
        "section": "Intro Hook",
        "text": "On the attack, baby, I'm bad"
      },
      {
        "t": 16,
        "section": "Intro Hook",
        "text": "I just wanna get caught up in this life"
      },
      {
        "t": 18,
        "section": "Intro Hook",
        "text": "I'm crazy, I'm mad, do it, no cap"
      },
      {
        "t": 20,
        "section": "Intro Hook",
        "text": "Only got one, so you better go live it up"
      },
      {
        "t": 22,
        "section": "Intro Hook",
        "text": "Cash in the bag, stadium packed, baby, I'm bad"
      },
      {
        "t": 27,
        "section": "Verse 1",
        "text": "Yo, I just wanna stay bad, stay mad"
      },
      {
        "t": 29,
        "section": "Verse 1",
        "text": "Chip on my shoulder 'cause they treat me like an outcast"
      },
      {
        "t": 31,
        "section": "Verse 1",
        "text": "I ain't gonna take that, stay back, I'll be swingin' hard"
      },
      {
        "t": 34,
        "section": "Verse 1",
        "text": "Till the hits come in all caps, I ain't gonna lay back"
      },
      {
        "t": 36,
        "section": "Verse 1",
        "text": "Pray that someone's gonna help me, ain't nobody like that"
      },
      {
        "t": 39,
        "section": "Verse 1",
        "text": "I ain't gonna wait, that's all fact, give me one shot"
      },
      {
        "t": 42,
        "section": "Verse 1",
        "text": "And I'll never give the throne back"
      },
      {
        "t": 44,
        "section": "Verse 1",
        "text": "I'm sick of being cautious, I'ma go cause some pain"
      },
      {
        "t": 47,
        "section": "Verse 1",
        "text": "Can't stop this, I'ma steal everybody's lane, call it shoplift"
      },
      {
        "t": 50,
        "section": "Verse 1",
        "text": "Sick of hearing everyone complain when they thoughtless"
      },
      {
        "t": 54,
        "section": "Verse 1",
        "text": "Taste the pain, it's like candy canes, it makes me go change"
      },
      {
        "t": 57,
        "section": "Verse 1",
        "text": "Into a better frame, into a better name"
      },
      {
        "t": 60,
        "section": "Verse 1",
        "text": "Society's insane, we all live for fame, yeah"
      },
      {
        "t": 63,
        "section": "Chorus",
        "text": "I got the cash in the bag, stadium packed"
      },
      {
        "t": 65,
        "section": "Chorus",
        "text": "Born a rockstar in this life, gonna live it up"
      },
      {
        "t": 68,
        "section": "Chorus",
        "text": "On the attack, baby, I'm bad, caught up in this life"
      },
      {
        "t": 71,
        "section": "Chorus",
        "text": "I'm crazy, I'm mad, do it, no cap, better go live it up"
      },
      {
        "t": 75,
        "section": "Drop",
        "text": "[Guitar & 808 Drop — Born a Rockstar]"
      },
      {
        "t": 124,
        "section": "Verse 2",
        "text": "I won't obey, you cannot tell me what I cannot say"
      },
      {
        "t": 128,
        "section": "Verse 2",
        "text": "I'm here to last, oh yeah, I'm here to stay"
      },
      {
        "t": 131,
        "section": "Chorus",
        "text": "I got the cash in the bag, stadium packed"
      },
      {
        "t": 134,
        "section": "Chorus",
        "text": "Born a rockstar in this life, gonna live it up"
      },
      {
        "t": 138,
        "section": "Chorus",
        "text": "I just wanna get caught up in this life"
      },
      {
        "t": 141,
        "section": "Chorus",
        "text": "I'm crazy, I'm mad, do it, no cap, better go live it up"
      },
      {
        "t": 145,
        "section": "Outro",
        "text": "Cash in the bag, stadium packed, baby, I'm bad"
      }
    ],
    "10": [
      {
        "t": 7,
        "section": "Verse 1",
        "text": "I wake up every minute with the fever dreams"
      },
      {
        "t": 9,
        "section": "Verse 1",
        "text": "I push a mind to a limit where it needs to feed"
      },
      {
        "t": 11,
        "section": "Verse 1",
        "text": "I work blind, got vision, I don't need to see"
      },
      {
        "t": 13,
        "section": "Verse 1",
        "text": "I'm pickin' mind over matter, I believe in me"
      },
      {
        "t": 15,
        "section": "Verse 1",
        "text": "I need to find more hours in the day to breathe"
      },
      {
        "t": 17,
        "section": "Verse 1",
        "text": "Need to find more power in the way I be"
      },
      {
        "t": 19,
        "section": "Verse 1",
        "text": "And when my mind turn sour with the painful scenes"
      },
      {
        "t": 20,
        "section": "Verse 1",
        "text": "I need to scream out louder, can't stop me"
      },
      {
        "t": 22,
        "section": "Verse 1",
        "text": "I wanna be the greatest like Rocky, leave 'em hatin' like a hobby"
      },
      {
        "t": 25,
        "section": "Verse 1",
        "text": "I'm out here makin' moves like a lobby, if you ain't with me it's your loss, see"
      },
      {
        "t": 28,
        "section": "Verse 1",
        "text": "Got my mind on the facts, python grab what I like real fast"
      },
      {
        "t": 31,
        "section": "Verse 1",
        "text": "Everything I attack, everything that I lack, I see matter fact"
      },
      {
        "t": 36,
        "section": "Pre-Chorus",
        "text": "'Cause I'm my own worst enemy, only if I let it be"
      },
      {
        "t": 43,
        "section": "Pre-Chorus",
        "text": "I can control anything, if I think carefully I control my destiny"
      },
      {
        "t": 52,
        "section": "Chorus",
        "text": "Deep up in my mind, I manifest it"
      },
      {
        "t": 56,
        "section": "Chorus",
        "text": "Every morning I wake up obsessed and"
      },
      {
        "t": 60,
        "section": "Chorus",
        "text": "Everything I do, I do the best, deep within my mind I manifest it"
      },
      {
        "t": 66,
        "section": "Drop",
        "text": "[Heavy Bass & Synth Drop]"
      },
      {
        "t": 105,
        "section": "Verse 2",
        "text": "Better love me, look what I'm becoming, in my mind I'm running"
      },
      {
        "t": 111,
        "section": "Verse 2",
        "text": "Better thoughts are coming and my mind is like a reflex"
      },
      {
        "t": 116,
        "section": "Verse 2",
        "text": "It knows just what I need next, turn my thoughts into a real threat"
      },
      {
        "t": 122,
        "section": "Pre-Chorus",
        "text": "'Cause I'm my own worst enemy, only if I let it be"
      },
      {
        "t": 125,
        "section": "Pre-Chorus",
        "text": "I can control anything, if I just think carefully I control my destiny"
      },
      {
        "t": 135,
        "section": "Chorus",
        "text": "Deep up in my mind, I manifest it"
      },
      {
        "t": 139,
        "section": "Chorus",
        "text": "Every morning I wake up obsessed and"
      },
      {
        "t": 144,
        "section": "Drop",
        "text": "[Final Anthem Drop — Manifest It]"
      }
    ],
    "11": [
      {
        "t": 4,
        "section": "Verse 1",
        "text": "Yeah, sometimes I get so mad, there's no controllin' me"
      },
      {
        "t": 11,
        "section": "Verse 1",
        "text": "My thoughts get so bad, I'm like I might grab a bat"
      },
      {
        "t": 14,
        "section": "Verse 1",
        "text": "I don't know my wrath, my blood boils over like, oh God, here it goes"
      },
      {
        "t": 18,
        "section": "Verse 1",
        "text": "I lost all feeling from my head to my toes"
      },
      {
        "t": 20,
        "section": "Verse 1",
        "text": "You said some things that I can't let go, stay tuned for the rest of the show"
      },
      {
        "t": 25,
        "section": "Verse 1",
        "text": "So have you ever felt betrayed? Switches how you see things, somethin' needs change"
      },
      {
        "t": 30,
        "section": "Verse 1",
        "text": "'Cause you got me messed up, let me show you what's up, enough is enough"
      },
      {
        "t": 34,
        "section": "Pre-Chorus",
        "text": "I'll take a face full of pavement just to make a statement"
      },
      {
        "t": 39,
        "section": "Pre-Chorus",
        "text": "I know there's no turning back"
      },
      {
        "t": 42,
        "section": "Pre-Chorus",
        "text": "Oh God, adrenaline wasted, so mad I can taste it, no turning back"
      },
      {
        "t": 48,
        "section": "Chorus",
        "text": "Ayo, ayo, I'll do what it takes, I ain't makin' mistakes like that"
      },
      {
        "t": 56,
        "section": "Chorus",
        "text": "Ayo, ayo, I'll lose my mind, I go crazy when I'm mad"
      },
      {
        "t": 63,
        "section": "Chorus",
        "text": "Ayo, ayo, now that I'm gone, yeah, I know there's no turning back"
      },
      {
        "t": 74,
        "section": "Chorus",
        "text": "Ayo, ayo, now that I'm gone, yeah, I know there's no turning back"
      },
      {
        "t": 89,
        "section": "Verse 2",
        "text": "I don't take no smoke, I'ma poke a hole through you, chokin's overdue"
      },
      {
        "t": 93,
        "section": "Verse 2",
        "text": "Come at me and you won't get any older dude"
      },
      {
        "t": 97,
        "section": "Verse 2",
        "text": "Heatin' up inside of me, blood so violently, thanks for trying me"
      },
      {
        "t": 100,
        "section": "Verse 2",
        "text": "Now it's finally time to see how this rivalry becomes my dynasty"
      },
      {
        "t": 106,
        "section": "Pre-Chorus",
        "text": "I'll take a face full of pavement, I know there's no turning back"
      },
      {
        "t": 119,
        "section": "Chorus",
        "text": "Ayo, ayo, I'll do what it takes, I ain't makin' mistakes like that"
      },
      {
        "t": 131,
        "section": "Chorus",
        "text": "Ayo, ayo, now that I'm gone, yeah, I know there's no turning back"
      },
      {
        "t": 143,
        "section": "Outro",
        "text": "Now that I'm gone, yeah, I know there's no turning back"
      }
    ],
    "12": [
      {
        "t": 20,
        "section": "Chorus",
        "text": "I wanna taste the pain, I think I'm seein' all red"
      },
      {
        "t": 24,
        "section": "Chorus",
        "text": "Two bullets in the gun, one shot to the head"
      },
      {
        "t": 27,
        "section": "Chorus",
        "text": "I need a blank space 'cause everything is a threat"
      },
      {
        "t": 31,
        "section": "Chorus",
        "text": "But I'd never back down, man, I'd rather be dead"
      },
      {
        "t": 34,
        "section": "Chorus",
        "text": "I'ma rock this life 'til I take my last breath"
      },
      {
        "t": 38,
        "section": "Chorus",
        "text": "I wanna make a change, got one life left, gonna go down swinging, don't forget"
      },
      {
        "t": 48,
        "section": "Verse 1",
        "text": "Everything is so boring, can't get up in the morning"
      },
      {
        "t": 54,
        "section": "Verse 1",
        "text": "I'm so sick of the mundane and routine, gonna break without warning"
      },
      {
        "t": 62,
        "section": "Chorus",
        "text": "I wanna taste the pain, I think I'm seein' all red"
      },
      {
        "t": 66,
        "section": "Chorus",
        "text": "Need a blank space 'cause everything is a threat"
      },
      {
        "t": 71,
        "section": "Chorus",
        "text": "I'ma rock this life 'til I take my last breath"
      },
      {
        "t": 76,
        "section": "Chorus",
        "text": "Got one life left, so I'm gonna go down swinging, don't you forget"
      },
      {
        "t": 87,
        "section": "Verse 2",
        "text": "I've gotta find a new purpose, something actually worth it"
      },
      {
        "t": 93,
        "section": "Verse 2",
        "text": "Look in the mirror and like what I see, sick of feeling so worthless"
      },
      {
        "t": 102,
        "section": "Bridge",
        "text": "You wanna sink or swim? I'm gonna go down swinging"
      },
      {
        "t": 106,
        "section": "Bridge",
        "text": "Look deep within, I get lost in the feeling"
      },
      {
        "t": 109,
        "section": "Bridge",
        "text": "I just need a win, time to make a change and I can take the pain"
      },
      {
        "t": 113,
        "section": "Bridge",
        "text": "You wanna sink or swim? I'm gonna go down swinging"
      },
      {
        "t": 118,
        "section": "Bridge",
        "text": "Gonna find my meaning, I can make a change, I wanna play the game"
      },
      {
        "t": 127,
        "section": "Outro",
        "text": "Gonna go down swinging, lost in the feeling"
      },
      {
        "t": 135,
        "section": "Outro",
        "text": "Time to make a change, I wanna play the game, yeah"
      }
    ],
    "13": [
      {
        "t": 2,
        "section": "Intro",
        "text": "Oh, oh, la-dah-la-dah-dah-dah-dah"
      },
      {
        "t": 11,
        "section": "Verse 1",
        "text": "Ice in my veins, I've been drivin' this train"
      },
      {
        "t": 14,
        "section": "Verse 1",
        "text": "Years in this lane, there's no stoppin' this flame"
      },
      {
        "t": 16,
        "section": "Verse 1",
        "text": "'Cause I came to the game and I changed it to play"
      },
      {
        "t": 19,
        "section": "Verse 1",
        "text": "How I like, rearranged it to my own domain"
      },
      {
        "t": 22,
        "section": "Verse 1",
        "text": "Yeah, I got what it takes, made lotsa mistakes"
      },
      {
        "t": 25,
        "section": "Verse 1",
        "text": "Takin' shots, skippin' breaks, feelin' lost, feelin' great"
      },
      {
        "t": 28,
        "section": "Verse 1",
        "text": "Poppin' off, singin' straight, never stopped, never changed"
      },
      {
        "t": 30,
        "section": "Verse 1",
        "text": "All the squad here to play and I've got somethin' to say"
      },
      {
        "t": 33,
        "section": "Chorus",
        "text": "I work hard each and every day, I get lost in the words I say"
      },
      {
        "t": 38,
        "section": "Chorus",
        "text": "I don't push pause, no, I push play, I won't stop 'til I make a change"
      },
      {
        "t": 44,
        "section": "Chorus",
        "text": "I withdraw on the things I make, I turn flaws into flawless traits"
      },
      {
        "t": 49,
        "section": "Chorus",
        "text": "I build tall, never cappin' space, I won't stop 'til I hear 'em say"
      },
      {
        "t": 55,
        "section": "Drop",
        "text": "Oh, oh, la-dah-la-dah-dah-dah-dah"
      },
      {
        "t": 77,
        "section": "Verse 2",
        "text": "6AM and I'm up again, I got tired eyes, need a cup of blend"
      },
      {
        "t": 82,
        "section": "Verse 2",
        "text": "That's right, in the AM, that's my only friend, sun comin' up on the horizon"
      },
      {
        "t": 87,
        "section": "Verse 2",
        "text": "Lose track of time, move fast and climb, a new class divine, true passion shines"
      },
      {
        "t": 93,
        "section": "Verse 2",
        "text": "Through passin' time, choose stackin' dimes, you snooze half the time while I move passin' by"
      },
      {
        "t": 99,
        "section": "Chorus",
        "text": "I work hard each and every day, I get lost in the words I say"
      },
      {
        "t": 104,
        "section": "Chorus",
        "text": "I don't push pause, no, I push play, I won't stop 'til I make a change"
      },
      {
        "t": 110,
        "section": "Chorus",
        "text": "I turn flaws into flawless traits, build tall, never cappin' space"
      },
      {
        "t": 116,
        "section": "Chorus",
        "text": "I won't stop 'til I hear 'em say"
      },
      {
        "t": 120,
        "section": "Drop",
        "text": "Oh, oh, la-dah-la-dah-dah-dah-dah"
      }
    ],
    "14": [
      {
        "t": 6,
        "section": "Intro",
        "text": "You can try to play, but you're never gonna beat me"
      },
      {
        "t": 9,
        "section": "Intro",
        "text": "Look the other way, what I'm doin' ain't easy"
      },
      {
        "t": 12,
        "section": "Intro",
        "text": "Bloody hands stained from the people who deceive me"
      },
      {
        "t": 15,
        "section": "Intro",
        "text": "Muddy hands break through the chains, go free me"
      },
      {
        "t": 18,
        "section": "Verse 1",
        "text": "Lookin' for change, lookin' for pain, pullin' a mob, pushin' a train"
      },
      {
        "t": 23,
        "section": "Verse 1",
        "text": "I'll never stop, stick to a lane, pick up the pieces and go rearrange"
      },
      {
        "t": 26,
        "section": "Verse 1",
        "text": "I'll be the best above all the rest, put me to the test, expect nothin' less"
      },
      {
        "t": 30,
        "section": "Verse 1",
        "text": "You're Checkers, I'm Chess, what's happenin' next?"
      },
      {
        "t": 32,
        "section": "Verse 1",
        "text": "Got the venom, a tangible weapon, no comin' in second, this life is a lesson"
      },
      {
        "t": 36,
        "section": "Verse 1",
        "text": "New engine from pain, that's a blessin', bold and obsession, all in his possession"
      },
      {
        "t": 40,
        "section": "Verse 1",
        "text": "Leave an impression and take your redemption, your mind is a weapon"
      },
      {
        "t": 43,
        "section": "Verse 1",
        "text": "Eleven eleven, it's time for progression"
      },
      {
        "t": 48,
        "section": "Chorus",
        "text": "You can try to play, but you're never gonna beat me"
      },
      {
        "t": 53,
        "section": "Chorus",
        "text": "Muddy hands break through the chains, go free me"
      },
      {
        "t": 60,
        "section": "Chorus",
        "text": "People like sheep move feet, herded easy, better stand tall, ready for a fight"
      },
      {
        "t": 67,
        "section": "Chorus",
        "text": "And when they try the chains, you can say, \"No, free me\""
      },
      {
        "t": 70,
        "section": "Verse 2",
        "text": "So he's been lookin' for somebody who could save him"
      },
      {
        "t": 73,
        "section": "Verse 2",
        "text": "Instead of searchin' inside for what they gave him"
      },
      {
        "t": 76,
        "section": "Verse 2",
        "text": "A strong will, strong mind causes mayhem, we can change the world, rearrange them"
      },
      {
        "t": 82,
        "section": "Verse 2",
        "text": "Stayin' on pace, runnin' the race, life is a chase, I wanna be first"
      },
      {
        "t": 86,
        "section": "Verse 2",
        "text": "Work 'til it hurts, high ambitions and the right mind take you so far"
      },
      {
        "t": 95,
        "section": "Verse 2",
        "text": "Take off, break off from the weak minds, you can change lives"
      },
      {
        "t": 100,
        "section": "Verse 2",
        "text": "You got one shot, you got one life, better pop off, what do you like?"
      },
      {
        "t": 105,
        "section": "Verse 2",
        "text": "Make a dream job, no nine-to-five, no mean boss, just my life and free thoughts"
      },
      {
        "t": 113,
        "section": "Chorus",
        "text": "You can try to play, but you're never gonna beat me"
      },
      {
        "t": 119,
        "section": "Chorus",
        "text": "Muddy hands break through the chains, go free me"
      },
      {
        "t": 127,
        "section": "Chorus",
        "text": "Better stand tall, ready for a fight, believe me"
      },
      {
        "t": 131,
        "section": "Chorus",
        "text": "And when they try the chains, you can say, \"No, free me\""
      }
    ],
    "15": [
      {
        "t": 0,
        "section": "Intro",
        "text": "[Instrumental] Drop by Anno Domini Beats (Hip-Hop)"
      },
      {
        "t": 16,
        "section": "Main Groove",
        "text": "[Full Groove] Main rhythm & instrumentation enters"
      },
      {
        "t": 116,
        "section": "Bridge",
        "text": "[Mid-Track Bridge] Dynamic shift / breakdown section"
      },
      {
        "t": 128,
        "section": "Final Section",
        "text": "[Climax] Full arrangement returns"
      },
      {
        "t": 168,
        "section": "Outro",
        "text": "[Outro] Closing resolution & fade"
      }
    ],
    "16": [
      {
        "t": 0,
        "section": "Intro",
        "text": "[Instrumental] Animal Beast by SefChol (Hip-Hop)"
      },
      {
        "t": 40,
        "section": "Main Groove",
        "text": "[Full Groove] Main rhythm & instrumentation enters"
      },
      {
        "t": 104,
        "section": "Bridge",
        "text": "[Mid-Track Bridge] Dynamic shift / breakdown section"
      },
      {
        "t": 116,
        "section": "Final Section",
        "text": "[Climax] Full arrangement returns"
      },
      {
        "t": 168,
        "section": "Outro",
        "text": "[Outro] Closing resolution & fade"
      }
    ],
    "17": [
      {
        "t": 0,
        "section": "Intro",
        "text": "[Instrumental] Love Aside by Patrick Patrikios (R&B)"
      },
      {
        "t": 20,
        "section": "Main Groove",
        "text": "[Full Groove] Main rhythm & instrumentation enters"
      },
      {
        "t": 60,
        "section": "Bridge",
        "text": "[Mid-Track Bridge] Dynamic shift / breakdown section"
      },
      {
        "t": 72,
        "section": "Final Section",
        "text": "[Climax] Full arrangement returns"
      },
      {
        "t": 159,
        "section": "Outro",
        "text": "[Outro] Closing resolution & fade"
      }
    ],
    "18": [
      {
        "t": 0,
        "section": "Intro",
        "text": "[Instrumental] Blue Dream by Cheel (R&B)"
      },
      {
        "t": 24,
        "section": "Main Groove",
        "text": "[Full Groove] Main rhythm & instrumentation enters"
      },
      {
        "t": 52,
        "section": "Bridge",
        "text": "[Mid-Track Bridge] Dynamic shift / breakdown section"
      },
      {
        "t": 64,
        "section": "Final Section",
        "text": "[Climax] Full arrangement returns"
      },
      {
        "t": 152,
        "section": "Outro",
        "text": "[Outro] Closing resolution & fade"
      }
    ],
    "19": [
      {
        "t": 0,
        "section": "Intro",
        "text": "[Instrumental] Stars by JVNA (Pop)"
      },
      {
        "t": 24,
        "section": "Main Groove",
        "text": "[Full Groove] Main rhythm & instrumentation enters"
      },
      {
        "t": 64,
        "section": "Bridge",
        "text": "[Mid-Track Bridge] Dynamic shift / breakdown section"
      },
      {
        "t": 76,
        "section": "Final Section",
        "text": "[Climax] Full arrangement returns"
      },
      {
        "t": 111,
        "section": "Outro",
        "text": "[Outro] Closing resolution & fade"
      }
    ],
    "20": [
      {
        "t": 0,
        "section": "Intro",
        "text": "[Instrumental] Demon by JVNA (Dance)"
      },
      {
        "t": 4,
        "section": "Main Groove",
        "text": "[Full Groove] Main rhythm & instrumentation enters"
      },
      {
        "t": 56,
        "section": "Bridge",
        "text": "[Mid-Track Bridge] Dynamic shift / breakdown section"
      },
      {
        "t": 68,
        "section": "Final Section",
        "text": "[Climax] Full arrangement returns"
      },
      {
        "t": 144,
        "section": "Outro",
        "text": "[Outro] Closing resolution & fade"
      }
    ],
    "21": [
      {
        "t": 0,
        "section": "Intro",
        "text": "[Instrumental] Just Dance by Patrick Patrikios (Dance)"
      },
      {
        "t": 48,
        "section": "Main Groove",
        "text": "[Full Groove] Main rhythm & instrumentation enters"
      },
      {
        "t": 80,
        "section": "Bridge",
        "text": "[Mid-Track Bridge] Dynamic shift / breakdown section"
      },
      {
        "t": 92,
        "section": "Final Section",
        "text": "[Climax] Full arrangement returns"
      },
      {
        "t": 146,
        "section": "Outro",
        "text": "[Outro] Closing resolution & fade"
      }
    ],
    "22": [
      {
        "t": 0,
        "section": "Intro",
        "text": "[Instrumental] Hyperspeed by Eveningland (Electronic)"
      },
      {
        "t": 24,
        "section": "Main Groove",
        "text": "[Full Groove] Main rhythm & instrumentation enters"
      },
      {
        "t": 40,
        "section": "Bridge",
        "text": "[Mid-Track Bridge] Dynamic shift / breakdown section"
      },
      {
        "t": 52,
        "section": "Final Section",
        "text": "[Climax] Full arrangement returns"
      },
      {
        "t": 96,
        "section": "Outro",
        "text": "[Outro] Closing resolution & fade"
      }
    ],
    "23": [
      {
        "t": 0,
        "section": "Intro",
        "text": "[Instrumental] Summer of 1984 by RKVC (Synthwave)"
      },
      {
        "t": 24,
        "section": "Main Groove",
        "text": "[Full Groove] Main rhythm & instrumentation enters"
      },
      {
        "t": 92,
        "section": "Bridge",
        "text": "[Mid-Track Bridge] Dynamic shift / breakdown section"
      },
      {
        "t": 104,
        "section": "Final Section",
        "text": "[Climax] Full arrangement returns"
      },
      {
        "t": 137,
        "section": "Outro",
        "text": "[Outro] Closing resolution & fade"
      }
    ],
    "24": [
      {
        "t": 0,
        "section": "Intro",
        "text": "[Instrumental] Lofi Study by FASSounds (Chill)"
      },
      {
        "t": 8,
        "section": "Main Groove",
        "text": "[Full Groove] Main rhythm & instrumentation enters"
      },
      {
        "t": 68,
        "section": "Bridge",
        "text": "[Mid-Track Bridge] Dynamic shift / breakdown section"
      },
      {
        "t": 80,
        "section": "Final Section",
        "text": "[Climax] Full arrangement returns"
      },
      {
        "t": 135,
        "section": "Outro",
        "text": "[Outro] Closing resolution & fade"
      }
    ],
    "25": [
      {
        "t": 0,
        "section": "Intro",
        "text": "[Instrumental] Storm Clouds by Purrple Cat (Chill)"
      },
      {
        "t": 20,
        "section": "Main Groove",
        "text": "[Full Groove] Main rhythm & instrumentation enters"
      },
      {
        "t": 76,
        "section": "Bridge",
        "text": "[Mid-Track Bridge] Dynamic shift / breakdown section"
      },
      {
        "t": 88,
        "section": "Final Section",
        "text": "[Climax] Full arrangement returns"
      },
      {
        "t": 144,
        "section": "Outro",
        "text": "[Outro] Closing resolution & fade"
      }
    ],
    "26": [
      {
        "t": 0,
        "section": "Intro",
        "text": "[Instrumental] Spirit Blossom by Roman Belov (Chill)"
      },
      {
        "t": 12,
        "section": "Main Groove",
        "text": "[Full Groove] Main rhythm & instrumentation enters"
      },
      {
        "t": 36,
        "section": "Bridge",
        "text": "[Mid-Track Bridge] Dynamic shift / breakdown section"
      },
      {
        "t": 48,
        "section": "Final Section",
        "text": "[Climax] Full arrangement returns"
      },
      {
        "t": 96,
        "section": "Outro",
        "text": "[Outro] Closing resolution & fade"
      }
    ],
    "27": [
      {
        "t": 0,
        "section": "Intro",
        "text": "[Instrumental] Bar Brawl by Bryan Teoh (Indie)"
      },
      {
        "t": 12,
        "section": "Main Groove",
        "text": "[Full Groove] Main rhythm & instrumentation enters"
      },
      {
        "t": 60,
        "section": "Bridge",
        "text": "[Mid-Track Bridge] Dynamic shift / breakdown section"
      },
      {
        "t": 72,
        "section": "Final Section",
        "text": "[Climax] Full arrangement returns"
      },
      {
        "t": 111,
        "section": "Outro",
        "text": "[Outro] Closing resolution & fade"
      }
    ],
    "28": [
      {
        "t": 0,
        "section": "Intro",
        "text": "[Instrumental] Celebration by Alexander Nakarada (Indie)"
      },
      {
        "t": 8,
        "section": "Main Groove",
        "text": "[Full Groove] Main rhythm & instrumentation enters"
      },
      {
        "t": 60,
        "section": "Bridge",
        "text": "[Mid-Track Bridge] Dynamic shift / breakdown section"
      },
      {
        "t": 72,
        "section": "Final Section",
        "text": "[Climax] Full arrangement returns"
      },
      {
        "t": 131,
        "section": "Outro",
        "text": "[Outro] Closing resolution & fade"
      }
    ],
    "29": [
      {
        "t": 0,
        "section": "Intro",
        "text": "[Instrumental] Sunset Riddim by Konrad OldMoney (World)"
      },
      {
        "t": 36,
        "section": "Main Groove",
        "text": "[Full Groove] Main rhythm & instrumentation enters"
      },
      {
        "t": 52,
        "section": "Bridge",
        "text": "[Mid-Track Bridge] Dynamic shift / breakdown section"
      },
      {
        "t": 64,
        "section": "Final Section",
        "text": "[Climax] Full arrangement returns"
      },
      {
        "t": 81,
        "section": "Outro",
        "text": "[Outro] Closing resolution & fade"
      }
    ],
    "30": [
      {
        "t": 0,
        "section": "Intro",
        "text": "[Instrumental] Black Knight by Rafael Krux (Ambient)"
      },
      {
        "t": 68,
        "section": "Main Groove",
        "text": "[Full Groove] Main rhythm & instrumentation enters"
      },
      {
        "t": 88,
        "section": "Bridge",
        "text": "[Mid-Track Bridge] Dynamic shift / breakdown section"
      },
      {
        "t": 100,
        "section": "Final Section",
        "text": "[Climax] Full arrangement returns"
      },
      {
        "t": 130,
        "section": "Outro",
        "text": "[Outro] Closing resolution & fade"
      }
    ]
  };

  /* ================= HELPERS ================= */
  function $(id) { return document.getElementById(id); }
  function fmtTime(sec) {
    if (!isFinite(sec) || sec < 0) sec = 0;
    var m = Math.floor(sec / 60), s = Math.floor(sec % 60);
    return m + ":" + (s < 10 ? "0" : "") + s;
  }
  function fmtTotal(sec) {
    var h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = Math.floor(sec % 60);
    if (h > 0) return h + "h " + m + "m";
    return m + "m " + (s < 10 ? "0" : "") + s + "s";
  }
  function fmtBytes(bytes) {
    if (!bytes) return "—";
    if (bytes < 1048576) return Math.round(bytes / 1024) + " KB";
    return (bytes / 1048576).toFixed(1) + " MB";
  }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function fileName(track) {
    return (track.artist + " - " + track.title + ".mp3").replace(/[<>:"/\\|?*]/g, "_");
  }
  function saveBlob(blob, filename) {
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url; a.download = filename;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
  }

  var toastTimer = null;
  function toast(msg) {
    var el = $("toast");
    el.textContent = msg; el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove("show"); }, 3200);
  }

  /* ================= PURE-JS ZIP BUILDER (zero CDN deps) ================= */
  var CRC_TABLE = (function () {
    var t = new Uint32Array(256);
    for (var n = 0; n < 256; n++) {
      var c = n;
      for (var k = 0; k < 8; k++) c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
      t[n] = c >>> 0;
    }
    return t;
  })();
  function crc32Bytes(u8) {
    var c = 0xffffffff;
    for (var i = 0; i < u8.length; i++) c = CRC_TABLE[(c ^ u8[i]) & 0xff] ^ (c >>> 8);
    return (c ^ 0xffffffff) >>> 0;
  }
  function buildBrowserZip(files) {
    // files: [{ name: string, data: Uint8Array }]
    var enc = new TextEncoder();
    var now = new Date();
    var dosTime = ((now.getHours() & 31) << 11) | ((now.getMinutes() & 63) << 5) | ((Math.floor(now.getSeconds() / 2)) & 31);
    var dosDate = (((Math.max(1980, now.getFullYear()) - 1980) & 127) << 9) | (((now.getMonth() + 1) & 15) << 5) | (now.getDate() & 31);
    var localParts = [];
    var centralParts = [];
    var offset = 0;

    for (var i = 0; i < files.length; i++) {
      var f = files[i];
      var nameBytes = enc.encode(f.name);
      var crc = crc32Bytes(f.data);
      var local = new Uint8Array(30);
      var lv = new DataView(local.buffer);
      lv.setUint32(0, 0x04034b50, true);
      lv.setUint16(4, 20, true);
      lv.setUint16(6, 0x0800, true);
      lv.setUint16(8, 0, true);
      lv.setUint16(10, dosTime, true);
      lv.setUint16(12, dosDate, true);
      lv.setUint32(14, crc, true);
      lv.setUint32(18, f.data.length, true);
      lv.setUint32(22, f.data.length, true);
      lv.setUint16(26, nameBytes.length, true);
      lv.setUint16(28, 0, true);
      localParts.push(local, nameBytes, f.data);

      var cen = new Uint8Array(46);
      var cv = new DataView(cen.buffer);
      cv.setUint32(0, 0x02014b50, true);
      cv.setUint16(4, 20, true);
      cv.setUint16(6, 20, true);
      cv.setUint16(8, 0x0800, true);
      cv.setUint16(10, 0, true);
      cv.setUint16(12, dosTime, true);
      cv.setUint16(14, dosDate, true);
      cv.setUint32(16, crc, true);
      cv.setUint32(20, f.data.length, true);
      cv.setUint32(24, f.data.length, true);
      cv.setUint16(28, nameBytes.length, true);
      cv.setUint32(42, offset, true);
      centralParts.push(cen, nameBytes);

      offset += 30 + nameBytes.length + f.data.length;
    }

    var centralSize = centralParts.reduce(function (s, p) { return s + p.length; }, 0);
    var end = new Uint8Array(22);
    var ev = new DataView(end.buffer);
    ev.setUint32(0, 0x06054b50, true);
    ev.setUint16(8, files.length, true);
    ev.setUint16(10, files.length, true);
    ev.setUint32(12, centralSize, true);
    ev.setUint32(16, offset, true);

    return new Blob(localParts.concat(centralParts, [end]), { type: "application/zip" });
  }

  /* ================= STATE ================= */
  var state = {
    queue: TRACKS.slice(),
    currentId: null,
    lyricsTrackId: null,
    shuffle: false,
    repeat: false,
    genre: "All",
    search: "",
    sort: "default",
    view: "grid",
    favOnly: false,
    favorites: new Set(JSON.parse(localStorage.getItem("muzik_favs") || "[]")),
    selected: new Set(),
    volume: parseFloat(localStorage.getItem("muzik_vol") || "0.8")
  };

  var audio = $("audio");
  audio.volume = state.volume;
  $("volume").value = Math.round(state.volume * 100);

  /* ================= VISUALIZER ================= */
  var audioCtx = null, analyser = null, freqData = null, vizFrame = null;
  function initVisualizer() {
    if (audioCtx) {
      if (audioCtx.state === "suspended") audioCtx.resume().catch(function () {});
      return;
    }
    try {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      audioCtx = new AC();
      var src = audioCtx.createMediaElementSource(audio);
      analyser = audioCtx.createAnalyser();
      analyser.fftSize = 64;
      src.connect(analyser);
      analyser.connect(audioCtx.destination);
      freqData = new Uint8Array(analyser.frequencyBinCount);
    } catch (e) {
      analyser = null;
    }
  }

  function drawViz() {
    var canvas = $("heroViz");
    if (!canvas) return;
    var ctx = canvas.getContext("2d");
    var w = canvas.width, h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    var bars = 16;
    var gap = 3;
    var bw = (w - gap * (bars - 1)) / bars;
    var playing = !audio.paused && state.currentId !== null;
    if (analyser && playing) analyser.getByteFrequencyData(freqData);

    var grad = ctx.createLinearGradient(0, h, 0, 0);
    grad.addColorStop(0, "#8b5cf6");
    grad.addColorStop(0.6, "#ec4899");
    grad.addColorStop(1, "#06b6d4");
    ctx.fillStyle = grad;

    for (var i = 0; i < bars; i++) {
      var val;
      if (analyser && playing && freqData) {
        val = freqData[i % freqData.length] / 255;
      } else if (playing) {
        val = 0.25 + 0.65 * Math.abs(Math.sin(Date.now() * 0.006 + i * 0.5));
      } else {
        val = 0.14 + 0.06 * Math.sin(i * 0.7);
      }
      var bh = Math.max(3, Math.round(val * h));
      var x = i * (bw + gap);
      var y = h - bh;
      ctx.beginPath();
      if (ctx.roundRect) ctx.roundRect(x, y, bw, bh, 2);
      else ctx.rect(x, y, bw, bh);
      ctx.fill();
    }
    vizFrame = requestAnimationFrame(drawViz);
  }
  drawViz();

  /* ================= FILTER / SORT ================= */
  function getVisible() {
    var list = TRACKS.filter(function (t) {
      if (state.genre === "🔥 All Phonk") { if (t.genre.indexOf("Phonk") === -1) return false; }
      else if (state.genre === "🎤 Vocals") { if (!t.vocals) return false; }
      else if (state.genre !== "All" && t.genre !== state.genre) return false;
      if (state.favOnly && !state.favorites.has(t.id)) return false;
      if (state.search) {
        var q = state.search.toLowerCase();
        if ((t.title + " " + t.artist + " " + t.genre).toLowerCase().indexOf(q) === -1) return false;
      }
      return true;
    });
    if (state.sort === "title") list.sort(function (a, b) { return a.title.localeCompare(b.title); });
    else if (state.sort === "artist") list.sort(function (a, b) { return a.artist.localeCompare(b.artist); });
    else if (state.sort === "duration-desc") list.sort(function (a, b) { return b.duration - a.duration; });
    else if (state.sort === "duration-asc") list.sort(function (a, b) { return a.duration - b.duration; });
    return list;
  }

  /* ================= SELECTION UI ================= */
  function updateSelectionUI() {
    var count = state.selected.size;
    var bar = $("selectionBar");
    bar.hidden = count === 0;
    if (count > 0) {
      var selectedTracks = TRACKS.filter(function (t) { return state.selected.has(t.id); });
      var bytes = selectedTracks.reduce(function (s, t) { return s + (t.size || 0); }, 0);
      $("selectionCount").textContent = count + (count === 1 ? " song selected" : " songs selected");
      $("selectionSize").textContent = "(" + fmtBytes(bytes) + ")";
      $("downloadSelectedBtn").textContent = count === 1 ? "⬇️ Download Selected (MP3)" : "⬇️ Download Selected (" + count + " ZIP)";
    }
    var visible = getVisible();
    var allVisSelected = visible.length > 0 && visible.every(function (t) { return state.selected.has(t.id); });
    $("selectVisibleBtn").textContent = allVisSelected ? "✕ Deselect Visible" : "☑ Select Visible";
  }

  function toggleSelect(id) {
    if (state.selected.has(id)) state.selected.delete(id);
    else state.selected.add(id);
    renderLibrary();
  }

  $("selectVisibleBtn").addEventListener("click", function () {
    var visible = getVisible();
    if (!visible.length) return;
    var allSel = visible.every(function (t) { return state.selected.has(t.id); });
    visible.forEach(function (t) {
      if (allSel) state.selected.delete(t.id);
      else state.selected.add(t.id);
    });
    renderLibrary();
  });

  $("clearSelectionBtn").addEventListener("click", function () {
    state.selected.clear();
    renderLibrary();
  });

  $("playSelectedBtn").addEventListener("click", function () {
    var list = TRACKS.filter(function (t) { return state.selected.has(t.id); });
    if (!list.length) return;
    state.queue = list.slice();
    playTrack(list[0].id);
    toast("Playing " + list.length + " selected tracks");
  });

  $("downloadSelectedBtn").addEventListener("click", function () {
    var list = TRACKS.filter(function (t) { return state.selected.has(t.id); });
    if (!list.length) return;
    if (list.length === 1) {
      downloadTrack(list[0].id, this);
    } else {
      downloadBundle(list, "muzik-selected-music", "muzik-selected-music.zip", "/api/download-selected?ids=" + list.map(function (t) { return t.id; }).join(","));
    }
  });

  /* ================= RENDER ================= */
  function renderGenres() {
    var genres = ["All", "🔥 All Phonk", "🎤 Vocals"].concat(TRACKS.map(function (t) { return t.genre; }).filter(function (v, i, a) { return a.indexOf(v) === i; }).sort());
    var row = $("genreRow");
    row.innerHTML = genres.map(function (g) {
      return '<button class="genre-chip' + (g === state.genre ? " active" : "") + '" data-genre="' + esc(g) + '">' + esc(g) + "</button>";
    }).join("");
    row.querySelectorAll(".genre-chip").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.genre = btn.getAttribute("data-genre");
        renderGenres(); renderLibrary();
      });
    });
  }

  function renderLibrary() {
    var list = getVisible();
    state.queue = list.slice();
    var grid = $("trackGrid");
    grid.className = "track-grid" + (state.view === "list" ? " list-view" : "");
    $("emptyState").hidden = list.length > 0;
    $("resultInfo").textContent = list.length === TRACKS.length
      ? "Showing all " + TRACKS.length + " tracks • Pick any to play or download"
      : "Showing " + list.length + " of " + TRACKS.length + " tracks";

    grid.innerHTML = list.map(function (t, i) {
      var isPlaying = t.id === state.currentId && !audio.paused;
      var isCurrent = t.id === state.currentId;
      var faved = state.favorites.has(t.id);
      var selected = state.selected.has(t.id);
      return '' +
      '<article class="track-card' + (isCurrent ? " playing" : "") + (selected ? " selected" : "") + '" data-id="' + t.id + '">' +
        '<div class="track-cover">' +
          '<img src="' + t.cover + '" alt="' + esc(t.title) + ' cover" loading="lazy" />' +
          '<button class="track-select-btn" data-action="select" title="Select for multi-download" aria-pressed="' + selected + '">' + (selected ? "✓" : "") + '</button>' +
          '<span class="track-index">#' + (i + 1) + '</span>' +
          '<span class="track-genre">' + esc(t.genre) + '</span>' +
          '<div class="cover-overlay"><button class="play-overlay" data-action="play" title="Play ' + esc(t.title) + '">' + (isPlaying ? "⏸" : "▶") + '</button></div>' +
        '</div>' +
        '<div class="track-body">' +
          '<div class="track-info">' +
            '<div class="track-title">' + esc(t.title) + '</div>' +
            '<div class="track-artist">' + esc(t.artist) + '</div>' +
            '<div class="track-meta"><span>⏱ ' + fmtTime(t.duration) + '</span><span>• ' + fmtBytes(t.size) + '</span><span>• MP3</span>' + (t.vocals ? '<span class="vocal-pill">🎤 Vocals</span>' : '') + '</div>' +
          '</div>' +
          '<div class="track-actions">' +
            '<button class="action-btn action-play" data-action="play">' + (isPlaying ? "⏸ Pause" : "▶ Play") + '</button>' +
            '<button class="action-btn action-download" data-action="download" title="Download ' + esc(t.title) + '">⬇️ MP3</button>' +
            '<button class="action-btn action-lyrics" data-action="lyrics" title="Show lyrics for ' + esc(t.title) + '">📝</button>' +
            '<button class="action-btn action-fav' + (faved ? " faved" : "") + '" data-action="fav" title="Favorite">' + (faved ? "♥" : "♡") + '</button>' +
          '</div>' +
        '</div>' +
      '</article>';
    }).join("");

    grid.querySelectorAll(".track-card").forEach(function (card) {
      var id = parseInt(card.getAttribute("data-id"), 10);
      card.querySelectorAll("[data-action]").forEach(function (btn) {
        btn.addEventListener("click", function (e) {
          e.stopPropagation();
          var action = btn.getAttribute("data-action");
          if (action === "play") toggleTrack(id);
          else if (action === "download") downloadTrack(id, btn);
          else if (action === "lyrics") openLyrics(id);
          else if (action === "fav") toggleFav(id);
          else if (action === "select") toggleSelect(id);
        });
      });
      card.querySelector(".track-cover").addEventListener("click", function (e) {
        if (e.target.closest("[data-action='select']")) return;
        toggleTrack(id);
      });
    });

    renderQueue();
    updateFavUI();
    updateSelectionUI();
  }

  function renderQueue() {
    var el = $("queueList");
    if (!state.queue.length) { el.innerHTML = '<p style="padding:1rem;color:var(--muted)">Queue is empty.</p>'; return; }
    el.innerHTML = state.queue.map(function (t) {
      return '<div class="queue-item' + (t.id === state.currentId ? " current" : "") + '" data-id="' + t.id + '">' +
        '<img src="' + t.cover + '" alt="" />' +
        '<div class="q-meta"><strong>' + esc(t.title) + '</strong><small>' + esc(t.artist) + " • " + fmtTime(t.duration) + '</small></div>' +
        '<button class="q-dl" data-dl="' + t.id + '" title="Download">⬇️</button>' +
      '</div>';
    }).join("");
    el.querySelectorAll(".queue-item").forEach(function (item) {
      item.addEventListener("click", function (e) {
        if (e.target.closest("[data-dl]")) return;
        playTrack(parseInt(item.getAttribute("data-id"), 10));
      });
    });
    el.querySelectorAll("[data-dl]").forEach(function (btn) {
      btn.addEventListener("click", function (e) {
        e.stopPropagation();
        downloadTrack(parseInt(btn.getAttribute("data-dl"), 10), btn);
      });
    });
  }

  function updateFavUI() {
    $("favCount").textContent = state.favorites.size;
    var cur = TRACKS.find(function (t) { return t.id === state.currentId; });
    var btn = $("playerFav");
    if (cur && state.favorites.has(cur.id)) { btn.textContent = "♥"; btn.classList.add("faved"); }
    else { btn.textContent = "♡"; btn.classList.remove("faved"); }
  }

  /* ================= PLAYER ================= */
  function queueIndex() { return state.queue.findIndex(function (t) { return t.id === state.currentId; }); }

  function playTrack(id) {
    var t = TRACKS.find(function (x) { return x.id === id; });
    if (!t) return;
    initVisualizer();
    state.currentId = id;
    audio.src = t.url;
    audio.play().catch(function () { toast("Tap play again to start audio"); });
    $("playerCover").src = t.cover;
    $("playerTitle").textContent = t.title;
    $("playerArtist").textContent = t.artist + " • " + t.genre;
    $("heroNowTitle").textContent = t.title;
    $("heroNowSub").textContent = t.artist + " • " + t.genre;
    updatePlayBtn(); renderLibrary(); updateFavUI();
    if ($("lyricsPanel").classList.contains("open")) renderLyrics(id);
  }

  function toggleTrack(id) {
    if (state.currentId === id) {
      initVisualizer();
      if (audio.paused) audio.play().catch(function () {}); else audio.pause();
      updatePlayBtn(); renderLibrary();
    } else {
      playTrack(id);
    }
  }

  function playNext(auto) {
    if (!state.queue.length) return;
    var idx = queueIndex();
    if (state.shuffle && !auto) {
      var r = Math.floor(Math.random() * state.queue.length);
      playTrack(state.queue[r].id); return;
    }
    var next = state.queue[(idx + 1) % state.queue.length];
    playTrack(next.id);
  }
  function playPrev() {
    if (!state.queue.length) return;
    if (audio.currentTime > 3) { audio.currentTime = 0; return; }
    var idx = queueIndex();
    var prev = state.queue[(idx - 1 + state.queue.length) % state.queue.length];
    playTrack(prev.id);
  }

  function updatePlayBtn() {
    var playing = !audio.paused && state.currentId !== null;
    $("playBtn").textContent = playing ? "⏸" : "▶";
    var eq = $("heroEq");
    if (eq) eq.classList.toggle("playing", playing);
    var lpBtn = $("lyricsPlayBtn");
    if (lpBtn) {
      var lyricsPlaying = playing && state.lyricsTrackId === state.currentId;
      lpBtn.textContent = lyricsPlaying ? "⏸ Pause" : "▶ Play";
    }
  }

  audio.addEventListener("play", function () { updatePlayBtn(); renderLibrary(); });
  audio.addEventListener("pause", function () { updatePlayBtn(); renderLibrary(); });
  audio.addEventListener("ended", function () {
    if (state.repeat) { audio.currentTime = 0; audio.play().catch(function () {}); }
    else playNext(true);
  });
  audio.addEventListener("timeupdate", function () {
    var d = audio.duration || 0;
    $("progress").value = d ? Math.round((audio.currentTime / d) * 1000) : 0;
    $("currentTime").textContent = fmtTime(audio.currentTime);
    $("duration").textContent = fmtTime(d);
    updateActiveLyric();
  });
  audio.addEventListener("loadedmetadata", function () {
    $("duration").textContent = fmtTime(audio.duration);
  });
  audio.addEventListener("error", function () {
    if (state.currentId) toast("Could not load audio. Please try again.");
  });

  $("playBtn").addEventListener("click", function () {
    if (!state.currentId) {
      if (state.queue.length) playTrack(state.queue[0].id);
      return;
    }
    initVisualizer();
    if (audio.paused) audio.play().catch(function () {}); else audio.pause();
  });
  $("nextBtn").addEventListener("click", function () { playNext(false); });
  $("prevBtn").addEventListener("click", playPrev);
  $("shuffleBtn").addEventListener("click", function () {
    state.shuffle = !state.shuffle;
    this.classList.toggle("active", state.shuffle);
    toast(state.shuffle ? "Shuffle on" : "Shuffle off");
  });
  $("repeatBtn").addEventListener("click", function () {
    state.repeat = !state.repeat;
    this.classList.toggle("active", state.repeat);
    toast(state.repeat ? "Repeat on" : "Repeat off");
  });
  $("progress").addEventListener("input", function () {
    if (audio.duration) audio.currentTime = (this.value / 1000) * audio.duration;
  });
  $("volume").addEventListener("input", function () {
    audio.volume = this.value / 100;
    localStorage.setItem("muzik_vol", String(audio.volume));
  });
  $("playerFav").addEventListener("click", function () {
    if (state.currentId) toggleFav(state.currentId);
  });
  $("playerDownload").addEventListener("click", function () {
    if (!state.currentId) { toast("Play a song first, then download it"); return; }
    downloadTrack(state.currentId, this);
  });

  function toggleFav(id) {
    if (state.favorites.has(id)) state.favorites.delete(id);
    else state.favorites.add(id);
    localStorage.setItem("muzik_favs", JSON.stringify(Array.from(state.favorites)));
    renderLibrary(); updateFavUI();
  }

  /* ================= DOWNLOADS ================= */
  function setBtnLoading(btn, loading, label) {
    if (!btn) return;
    if (loading) { btn.dataset.orig = btn.innerHTML; btn.innerHTML = "⏳ " + (label || "Saving…"); btn.disabled = true; }
    else if (btn.dataset.orig) { btn.innerHTML = btn.dataset.orig; btn.disabled = false; }
  }

  function downloadTrack(id, btn) {
    var t = TRACKS.find(function (x) { return x.id === id; });
    if (!t) return;
    setBtnLoading(btn, true, "Saving…");
    toast("Downloading: " + t.title + " — " + t.artist);
    fetch("/api/download?id=" + t.id)
      .then(function (r) {
        if (!r.ok) throw new Error("api failed");
        return r.blob();
      })
      .then(function (blob) {
        if (blob.size < 1000) throw new Error("too small");
        saveBlob(blob, fileName(t));
        toast("✅ Downloaded: " + fileName(t));
        setBtnLoading(btn, false);
      })
      .catch(function () {
        // Direct same-origin static track fallback
        fetch(t.url)
          .then(function (r) {
            if (!r.ok) throw new Error("static failed");
            return r.blob();
          })
          .then(function (blob) {
            saveBlob(blob, fileName(t));
            toast("✅ Downloaded: " + fileName(t));
            setBtnLoading(btn, false);
          })
          .catch(function () {
            toast("❌ Download failed — please try again");
            setBtnLoading(btn, false);
          });
      });
  }

  /* ---- Download Bundle (Selected or All as ZIP) ---- */
  var dlAbort = null;
  function openDlModal(title, sub) {
    $("downloadModal").hidden = false;
    $("dlDone").hidden = true;
    $("dlCancel").hidden = false;
    $("dlTitle").textContent = title;
    setDlProgress(0, sub);
  }
  function closeDlModal() { $("downloadModal").hidden = true; }
  function setDlProgress(pct, msg) {
    $("dlProgress").style.width = Math.min(100, Math.max(0, pct)) + "%";
    $("dlPercent").textContent = Math.round(pct) + "%";
    if (msg) $("dlSub").textContent = msg;
  }

  function downloadBundle(tracks, folderName, zipName, apiEndpoint) {
    var label = tracks.length === TRACKS.length ? "all " + tracks.length + " tracks" : tracks.length + " selected tracks";
    openDlModal(
      tracks.length === TRACKS.length ? "Downloading all music…" : "Downloading selected music…",
      "Preparing " + zipName + " (" + label + ")."
    );
    toast("Preparing ZIP (" + label + ")…");
    dlAbort = new AbortController();
    var signal = dlAbort.signal;

    var estBytes = tracks.reduce(function (s, t) { return s + (t.size || 0); }, 0);
    var useDirectBrowserZip = (location.hostname.indexOf("vercel") !== -1 && estBytes > 3.8 * 1024 * 1024);
    (useDirectBrowserZip ? Promise.reject(new Error("use_browser_zip")) : fetch(apiEndpoint, { signal: signal }))
      .then(function (r) {
        if (!r.ok) throw new Error("server zip failed");
        var total = parseInt(r.headers.get("Content-Length") || "0", 10);
        var received = 0;
        var reader = r.body.getReader();
        var chunks = [];
        function pump() {
          return reader.read().then(function (res) {
            if (res.done) return new Blob(chunks, { type: "application/zip" });
            chunks.push(res.value);
            received += res.value.length;
            if (total > 0) setDlProgress((received / total) * 100, "Downloading… " + fmtBytes(received) + " of " + fmtBytes(total));
            else setDlProgress(Math.min(90, received / 50000), "Downloading… " + fmtBytes(received));
            return pump();
          });
        }
        return pump();
      })
      .then(function (blob) {
        if (blob.size < 500) throw new Error("zip too small");
        saveBlob(blob, zipName);
        setDlProgress(100, "Done! Your ZIP with " + label + " is downloading.");
        $("dlDone").hidden = false; $("dlCancel").hidden = true;
        toast("✅ Downloaded " + zipName);
      })
      .catch(function (err) {
        if (err && err.name === "AbortError") { setDlProgress(0, "Cancelled."); return; }
        // Pure-JS same-origin browser ZIP fallback (no external CDN!)
        setDlProgress(5, "Packing ZIP directly in your browser…");
        buildZipInBrowser(tracks, folderName, signal)
          .then(function (blob) {
            saveBlob(blob, zipName);
            setDlProgress(100, "Done! Your ZIP with " + label + " is downloading.");
            $("dlDone").hidden = false; $("dlCancel").hidden = true;
            toast("✅ Downloaded " + zipName);
          })
          .catch(function (e2) {
            if (e2 && e2.name === "AbortError") { setDlProgress(0, "Cancelled."); return; }
            setDlProgress(0, "Download failed — please check your connection and retry.");
            toast("❌ Could not pack ZIP");
          });
      });
  }

  function buildZipInBrowser(tracks, folderName, signal) {
    var enc = new TextEncoder();
    var playlistTxt = "Muzik — Music Playlist\n" + "=".repeat(22) + "\n\n" +
      tracks.map(function (t, i) { return (i + 1) + ". " + t.artist + " - " + t.title + " [" + t.genre + "] (" + t.duration + "s)"; }).join("\n") + "\n";
    var playlistM3u = "#EXTM3U\n" +
      tracks.map(function (t) { return "#EXTINF:" + t.duration + "," + t.artist + " - " + t.title + "\n" + fileName(t); }).join("\n") + "\n";
    var files = [
      { name: folderName + "/playlist.txt", data: enc.encode(playlistTxt) },
      { name: folderName + "/playlist.m3u", data: enc.encode(playlistM3u) }
    ];
    var chain = Promise.resolve();
    tracks.forEach(function (t, i) {
      chain = chain.then(function () {
        if (signal && signal.aborted) throw new DOMException("Aborted", "AbortError");
        setDlProgress(5 + (i / tracks.length) * 85, "Packing " + (i + 1) + "/" + tracks.length + ": " + t.title + "…");
        return fetch(t.url, { signal: signal }).then(function (r) {
          if (!r.ok) throw new Error("fetch failed");
          return r.arrayBuffer();
        }).then(function (buf) {
          files.push({ name: folderName + "/" + fileName(t), data: new Uint8Array(buf) });
          if (LYRICS[t.id]) {
            files.push({
              name: folderName + "/lyrics/" + fileName(t).replace(/\.mp3$/i, ".txt"),
              data: enc.encode(formatLyricsTxt(t, LYRICS[t.id]))
            });
          }
        });
      });
    });
    return chain.then(function () {
      setDlProgress(95, "Finalizing ZIP…");
      return buildBrowserZip(files);
    });
  }

  function downloadAll() {
    downloadBundle(TRACKS, "muzik-all-music", "muzik-all-music.zip", "/api/download-all");
  }

  $("dlCancel").addEventListener("click", function () {
    if (dlAbort) dlAbort.abort();
    closeDlModal();
  });
  $("dlDone").addEventListener("click", closeDlModal);
  $("downloadModal").addEventListener("click", function (e) { if (e.target === this) closeDlModal(); });

  ["navDownloadAll", "mobileDownloadAll", "heroDownloadAll", "toolbarDownloadAll", "bannerDownloadAll"].forEach(function (id) {
    var el = $(id);
    if (el) el.addEventListener("click", downloadAll);
  });

  /* ================= SEARCH / NAV / FILTER UI ================= */
  function syncSearch(val) {
    state.search = val.trim();
    $("searchInput").value = val;
    $("navSearch").value = val;
    $("clearSearch").hidden = !val;
    renderLibrary();
  }
  $("searchInput").addEventListener("input", function () { syncSearch(this.value); });
  $("navSearch").addEventListener("input", function () {
    syncSearch(this.value);
    if (this.value.trim()) $("library").scrollIntoView({ behavior: "smooth", block: "start" });
  });
  $("clearSearch").addEventListener("click", function () { syncSearch(""); });
  $("sortSelect").addEventListener("change", function () { state.sort = this.value; renderLibrary(); });
  $("favOnly").addEventListener("change", function () { state.favOnly = this.checked; renderLibrary(); });
  $("resetFilters").addEventListener("click", function () {
    state.genre = "All"; state.search = ""; state.favOnly = false; state.sort = "default";
    $("favOnly").checked = false; $("sortSelect").value = "default"; syncSearch("");
    renderGenres(); renderLibrary();
  });
  $("gridViewBtn").addEventListener("click", function () {
    state.view = "grid"; this.classList.add("active"); $("listViewBtn").classList.remove("active"); renderLibrary();
  });
  $("listViewBtn").addEventListener("click", function () {
    state.view = "list"; this.classList.add("active"); $("gridViewBtn").classList.remove("active"); renderLibrary();
  });

  // Nav link handlers
  document.querySelectorAll("[data-nav]").forEach(function (link) {
    link.addEventListener("click", function () {
      var mode = link.getAttribute("data-nav");
      document.querySelectorAll(".nav-link").forEach(function (n) { n.classList.remove("active"); });
      var topMatch = document.querySelector('.nav-link[data-nav="' + mode + '"]');
      if (topMatch) topMatch.classList.add("active");

      if (mode === "library") {
        state.favOnly = false;
        $("favOnly").checked = false;
        renderLibrary();
      } else if (mode === "favorites") {
        state.favOnly = true;
        $("favOnly").checked = true;
        renderLibrary();
      } else if (mode === "genres") {
        state.favOnly = false;
        $("favOnly").checked = false;
        renderLibrary();
        setTimeout(function () { $("toolbar").scrollIntoView({ behavior: "smooth", block: "start" }); }, 60);
      }
      $("mobileMenu").classList.remove("open");
    });
  });

  function playAll() {
    var list = getVisible();
    if (!list.length) { toast("No songs to play — check your filters"); return; }
    playTrack(list[0].id);
    $("library").scrollIntoView({ behavior: "smooth", block: "start" });
  }
  $("heroPlayAll").addEventListener("click", playAll);
  $("toolbarPlayAll").addEventListener("click", playAll);

  /* ================= LYRICS ================= */
  function formatLyricsTxt(track, lines) {
    var header = track.title + " — " + track.artist + " (" + track.genre + ")\n" + "=".repeat(36) + "\n\n";
    var lastSection = "";
    var body = (lines || []).map(function (l) {
      var prefix = l.section && l.section !== lastSection ? "\n[" + l.section + "]\n" : "";
      lastSection = l.section || lastSection;
      return prefix + l.text;
    }).join("\n").trim();
    return header + body + "\n";
  }

  function formatLyricsLrc(track, lines) {
    var meta = "[ti:" + track.title + "]\n[ar:" + track.artist + "]\n[al:Muzik Library]\n\n";
    var body = (lines || []).map(function (l) {
      var m = Math.floor(l.t / 60);
      var s = (l.t % 60).toFixed(2);
      if (s.length < 5) s = "0" + s;
      return "[" + (m < 10 ? "0" : "") + m + ":" + s + "]" + l.text;
    }).join("\n");
    return meta + body + "\n";
  }

  function renderLyrics(id) {
    var t = TRACKS.find(function (x) { return x.id === id; });
    if (!t) return;
    state.lyricsTrackId = id;
    var aiBox = $("lyricsAiBox");
    if (aiBox) { aiBox.hidden = true; aiBox.innerHTML = ""; }
    var lines = LYRICS[id] || [];
    $("lyricsCover").src = t.cover;
    $("lyricsGenre").textContent = t.genre + (t.vocals ? " • Synced Lyrics" : " • Beat Map");
    $("lyricsTitle").textContent = t.title;
    $("lyricsArtist").textContent = t.artist + " • " + fmtTime(t.duration);

    var body = $("lyricsBody");
    if (!lines.length) {
      body.innerHTML = '<p style="color:var(--muted);padding:1rem 0">Instrumental track — no lyrics available.</p>';
    } else {
      var lastSection = "";
      body.innerHTML = lines.map(function (l, idx) {
        var secHtml = l.section && l.section !== lastSection
          ? '<div class="lyric-section">' + esc(l.section) + "</div>"
          : "";
        lastSection = l.section || lastSection;
        return secHtml +
          '<button class="lyric-line" data-idx="' + idx + '" data-time="' + l.t + '">' +
            '<span class="lyric-time">' + fmtTime(l.t) + "</span>" +
            '<span class="lyric-text">' + esc(l.text) + "</span>" +
          "</button>";
      }).join("");
      body.querySelectorAll(".lyric-line").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var seekTo = parseFloat(btn.getAttribute("data-time")) || 0;
          if (state.currentId !== id) {
            playTrack(id);
            audio.addEventListener("loadedmetadata", function onMeta() {
              audio.removeEventListener("loadedmetadata", onMeta);
              audio.currentTime = seekTo;
            });
          } else {
            initVisualizer();
            audio.currentTime = seekTo;
            if (audio.paused) audio.play().catch(function () {});
          }
        });
      });
    }
    updatePlayBtn();
    updateActiveLyric();
  }

  function updateActiveLyric() {
    var panel = $("lyricsPanel");
    if (!panel || !panel.classList.contains("open")) return;
    var lines = panel.querySelectorAll(".lyric-line");
    if (!lines.length) return;
    if (state.currentId !== state.lyricsTrackId) {
      lines.forEach(function (el) { el.classList.remove("active", "past"); });
      return;
    }
    var cur = audio.currentTime || 0;
    var activeIdx = -1;
    lines.forEach(function (el, i) {
      var t = parseFloat(el.getAttribute("data-time")) || 0;
      if (cur >= t) activeIdx = i;
    });
    lines.forEach(function (el, i) {
      el.classList.toggle("active", i === activeIdx);
      el.classList.toggle("past", activeIdx >= 0 && i < activeIdx);
    });
  }

  function syncOverlay() {
    var anyOpen = $("queuePanel").classList.contains("open") ||
      $("lyricsPanel").classList.contains("open") ||
      ($("aiPanel") && $("aiPanel").classList.contains("open"));
    $("overlay").classList.toggle("show", Boolean(anyOpen));
  }

  function setLyricsOpen(open, id) {
    if (open) {
      setQueueOpen(false);
      setAiOpen(false);
      var targetId = id || state.currentId || (state.queue[0] && state.queue[0].id) || TRACKS[0].id;
      renderLyrics(targetId);
    }
    $("lyricsPanel").classList.toggle("open", open);
    $("lyricsPanel").setAttribute("aria-hidden", String(!open));
    $("playerLyrics").classList.toggle("active", open);
    syncOverlay();
  }

  function openLyrics(id) { setLyricsOpen(true, id); }
  function closeLyrics() { setLyricsOpen(false); }

  $("playerLyrics").addEventListener("click", function () {
    var isOpen = $("lyricsPanel").classList.contains("open");
    if (isOpen && (!state.currentId || state.lyricsTrackId === state.currentId)) closeLyrics();
    else openLyrics(state.currentId || (state.queue[0] && state.queue[0].id) || TRACKS[0].id);
  });
  $("heroLyricsBtn").addEventListener("click", function () {
    openLyrics(state.currentId || (state.queue[0] && state.queue[0].id) || TRACKS[0].id);
  });
  $("lyricsClose").addEventListener("click", closeLyrics);
  $("lyricsPlayBtn").addEventListener("click", function () {
    if (state.lyricsTrackId) toggleTrack(state.lyricsTrackId);
  });
  $("lyricsAiBtn").addEventListener("click", function () {
    var id = state.lyricsTrackId || state.currentId || TRACKS[0].id;
    var box = $("lyricsAiBox");
    var btn = this;
    setBtnLoading(btn, true, "Thinking…");
    box.hidden = false;
    box.innerHTML = '<strong>✨ OpenRouter AI Analysis</strong><p>Analyzing track vibe &amp; similar picks…</p>';
    fetch("/api/openrouter", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ mode: "explain", trackId: id, model: $("aiModelSelect") ? $("aiModelSelect").value : "" })
    })
      .then(function (r) { return r.json(); })
      .then(function (data) {
        setBtnLoading(btn, false);
        if (!data.ok) {
          box.innerHTML = '<strong>✨ OpenRouter Setup Needed</strong><p>' + esc(data.error || "Could not reach OpenRouter.") + '</p>';
          return;
        }
        var tags = (data.vibeTags || []).map(function (v) { return '<span class="vocal-pill">' + esc(v) + '</span>'; }).join(" ");
        var sim = (data.tracks || []).map(function (st) {
          return '<button class="ai-chip" data-play-id="' + st.id + '">▶ ' + esc(st.title) + '</button>';
        }).join(" ");
        box.innerHTML = '<strong>✨ ' + esc(data.model || "OpenRouter") + '</strong>' +
          '<p>' + esc(data.reply) + '</p>' +
          (tags ? '<div style="margin-top:.45rem;display:flex;gap:.35rem;flex-wrap:wrap">' + tags + '</div>' : '') +
          (sim ? '<div style="margin-top:.55rem;display:flex;gap:.35rem;flex-wrap:wrap;align-items:center"><small style="color:var(--muted)">Similar:</small>' + sim + '</div>' : '');
        box.querySelectorAll("[data-play-id]").forEach(function (b) {
          b.addEventListener("click", function () {
            playTrack(parseInt(b.getAttribute("data-play-id"), 10));
          });
        });
      })
      .catch(function () {
        setBtnLoading(btn, false);
        box.innerHTML = '<strong>✨ Error</strong><p>Failed to reach /api/openrouter.</p>';
      });
  });
  $("lyricsCopyBtn").addEventListener("click", function () {
    var t = TRACKS.find(function (x) { return x.id === state.lyricsTrackId; });
    if (!t) return;
    var txt = formatLyricsTxt(t, LYRICS[t.id] || []);
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).then(function () { toast("📋 Lyrics copied to clipboard"); }).catch(function () { toast("Could not copy lyrics"); });
    } else {
      toast("Clipboard unavailable");
    }
  });
  $("lyricsDlTxtBtn").addEventListener("click", function () {
    var t = TRACKS.find(function (x) { return x.id === state.lyricsTrackId; });
    if (!t) return;
    var txt = formatLyricsTxt(t, LYRICS[t.id] || []);
    saveBlob(new Blob([txt], { type: "text/plain;charset=utf-8" }), fileName(t).replace(/\.mp3$/i, " (Lyrics).txt"));
    toast("⬇️ Saved lyrics (.txt)");
  });
  $("lyricsDlLrcBtn").addEventListener("click", function () {
    var t = TRACKS.find(function (x) { return x.id === state.lyricsTrackId; });
    if (!t) return;
    var lrc = formatLyricsLrc(t, LYRICS[t.id] || []);
    saveBlob(new Blob([lrc], { type: "text/plain;charset=utf-8" }), fileName(t).replace(/\.mp3$/i, ".lrc"));
    toast("⬇️ Saved synced lyrics (.lrc)");
  });

  /* ================= AI DJ (OPENROUTER) ================= */
  var aiStatusLoaded = false;
  function checkAiStatus() {
    var dot = $("aiStatusDot");
    var txt = $("aiStatusText");
    fetch("/api/openrouter?action=status")
      .then(function (r) { return r.json(); })
      .then(function (data) {
        aiStatusLoaded = true;
        if (data.configured && data.valid) {
          dot.className = "ai-dot ok";
          var rem = data.keyInfo && data.keyInfo.limit_remaining != null
            ? " • Limit rem: $" + Number(data.keyInfo.limit_remaining).toFixed(2)
            : "";
          txt.textContent = "OpenRouter connected (" + (data.defaultModel || "openrouter/free") + ")" + rem;
        } else if (data.configured) {
          dot.className = "ai-dot warn";
          txt.textContent = "Key set, check error: " + (data.error || "invalid key");
        } else {
          dot.className = "ai-dot warn";
          txt.textContent = "Add OPENROUTER_API_KEY on Vercel -> Env Vars";
        }
        if (data.defaultModel && $("aiModelSelect")) {
          var sel = $("aiModelSelect");
          if (!Array.from(sel.options).some(function (o) { return o.value === data.defaultModel; })) {
            var opt = document.createElement("option");
            opt.value = data.defaultModel; opt.textContent = data.defaultModel + " (Env Default)";
            sel.insertBefore(opt, sel.firstChild);
          }
          sel.value = data.defaultModel;
        }
      })
      .catch(function () {
        dot.className = "ai-dot warn";
        txt.textContent = "Could not check /api/openrouter";
      });
  }

  function loadOpenRouterModels() {
    var btn = $("aiRefreshModelsBtn");
    setBtnLoading(btn, true, "Loading…");
    fetch("/api/openrouter?action=models&limit=60")
      .then(function (r) { return r.json(); })
      .then(function (data) {
        setBtnLoading(btn, false);
        var sel = $("aiModelSelect");
        var prev = sel.value;
        var list = data.models || [];
        if (!list.length) { toast("No models returned"); return; }
        sel.innerHTML = list.map(function (m) {
          return '<option value="' + esc(m.id) + '">' + esc(m.name) + (m.is_free ? " [FREE]" : "") + '</option>';
        }).join("");
        if (Array.from(sel.options).some(function (o) { return o.value === prev; })) sel.value = prev;
        toast("✅ Loaded " + list.length + " OpenRouter models");
      })
      .catch(function () {
        setBtnLoading(btn, false);
        toast("❌ Could not fetch OpenRouter models");
      });
  }

  function runAiQuery(promptText) {
    var prompt = (promptText || $("aiPrompt").value || "").trim();
    if (!prompt) { toast("Type a prompt or tap a mood chip"); return; }
    $("aiPrompt").value = prompt;
    var mode = $("aiModeSelect").value || "recommend";
    var model = $("aiModelSelect").value || "";
    var btn = $("aiAskBtn");
    var out = $("aiResult");
    setBtnLoading(btn, true, "Thinking…");
    out.innerHTML = '<div class="ai-card"><h4>✨ Asking OpenRouter (' + esc(model || "openrouter/free") + ')…</h4><p>Fetching live response &amp; matching tracks…</p></div>';

    fetch("/api/openrouter", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ mode: mode, prompt: prompt, model: model })
    })
      .then(function (r) { return r.json(); })
      .then(function (data) {
        setBtnLoading(btn, false);
        if (!data.ok) {
          out.innerHTML = '<div class="ai-card"><h4>⚠️ OpenRouter Notice</h4><p>' + esc(data.error || "Request failed") +
            '</p><p style="margin-top:.5rem;color:var(--accent3)">Add <strong>OPENROUTER_API_KEY</strong> in Vercel → Project Settings → Environment Variables, then redeploy.</p></div>';
          return;
        }
        var recTracks = data.tracks || [];
        var cardsHtml = recTracks.map(function (t) {
          return '<div class="ai-track-row" data-id="' + t.id + '">' +
            '<img src="' + t.cover + '" alt="" />' +
            '<div class="ai-track-meta"><strong>' + esc(t.title) + '</strong><small>' + esc(t.artist) + ' • ' + esc(t.genre) + ' • ' + fmtTime(t.duration) + '</small></div>' +
            '<button class="icon-btn" data-ai-play="' + t.id + '" title="Play">▶</button>' +
            '<button class="icon-btn" data-ai-dl="' + t.id + '" title="Download MP3">⬇️</button>' +
          '</div>';
        }).join("");

        var actionsHtml = recTracks.length
          ? '<div class="ai-card-actions">' +
              '<button class="btn btn-primary btn-sm" id="aiPlayMixBtn">▶ Play Mix (' + recTracks.length + ')</button>' +
              '<button class="btn btn-download-all btn-sm" id="aiSelectMixBtn">☑ Select Mix for ZIP</button>' +
            '</div>'
          : '';

        out.innerHTML = '<div class="ai-card">' +
          '<h4>' + esc(data.playlistName || (mode === "chat" ? "AI DJ Reply" : "Custom AI Mix")) + '</h4>' +
          '<p>' + esc(data.reply || "") + '</p>' +
          '<p style="margin-top:.45rem;font-size:.74rem;color:var(--muted2)">Model: ' + esc(data.model || model) + '</p>' +
          actionsHtml +
          (cardsHtml ? '<div class="ai-track-list">' + cardsHtml + '</div>' : '') +
        '</div>';

        if (recTracks.length) {
          $("aiPlayMixBtn").addEventListener("click", function () {
            state.queue = recTracks.slice();
            playTrack(recTracks[0].id);
            toast("▶ Playing AI mix (" + recTracks.length + " tracks)");
          });
          $("aiSelectMixBtn").addEventListener("click", function () {
            recTracks.forEach(function (t) { state.selected.add(t.id); });
            renderLibrary();
            toast("☑ Selected " + recTracks.length + " AI tracks for ZIP");
          });
        }
        out.querySelectorAll("[data-ai-play]").forEach(function (b) {
          b.addEventListener("click", function (e) {
            e.stopPropagation();
            playTrack(parseInt(b.getAttribute("data-ai-play"), 10));
          });
        });
        out.querySelectorAll("[data-ai-dl]").forEach(function (b) {
          b.addEventListener("click", function (e) {
            e.stopPropagation();
            downloadTrack(parseInt(b.getAttribute("data-ai-dl"), 10), b);
          });
        });
        out.querySelectorAll(".ai-track-row").forEach(function (row) {
          row.addEventListener("click", function () {
            playTrack(parseInt(row.getAttribute("data-id"), 10));
          });
        });
      })
      .catch(function () {
        setBtnLoading(btn, false);
        out.innerHTML = '<div class="ai-card"><h4>❌ Connection Error</h4><p>Could not reach /api/openrouter.</p></div>';
      });
  }

  function setAiOpen(open) {
    if (!$("aiPanel")) return;
    if (open) {
      setQueueOpen(false);
      $("lyricsPanel").classList.remove("open");
      $("lyricsPanel").setAttribute("aria-hidden", "true");
      $("playerLyrics").classList.remove("active");
      if (!aiStatusLoaded) checkAiStatus();
    }
    $("aiPanel").classList.toggle("open", open);
    $("aiPanel").setAttribute("aria-hidden", String(!open));
    syncOverlay();
  }

  ["navAiBtn", "mobileAiBtn", "heroAiBtn"].forEach(function (id) {
    var el = $(id);
    if (el) el.addEventListener("click", function () {
      $("mobileMenu").classList.remove("open");
      setAiOpen(true);
    });
  });
  if ($("aiClose")) $("aiClose").addEventListener("click", function () { setAiOpen(false); });
  if ($("aiRefreshModelsBtn")) $("aiRefreshModelsBtn").addEventListener("click", loadOpenRouterModels);
  if ($("aiForm")) $("aiForm").addEventListener("submit", function (e) { e.preventDefault(); runAiQuery(); });
  document.querySelectorAll("[data-ai-prompt]").forEach(function (chip) {
    chip.addEventListener("click", function () { runAiQuery(chip.getAttribute("data-ai-prompt")); });
  });

  /* ================= QUEUE / MENU ================= */
  function setQueueOpen(open) {
    if (open) {
      $("lyricsPanel").classList.remove("open");
      $("lyricsPanel").setAttribute("aria-hidden", "true");
      $("playerLyrics").classList.remove("active");
      if ($("aiPanel")) {
        $("aiPanel").classList.remove("open");
        $("aiPanel").setAttribute("aria-hidden", "true");
      }
    }
    $("queuePanel").classList.toggle("open", open);
    $("queuePanel").setAttribute("aria-hidden", String(!open));
    syncOverlay();
  }
  $("queueBtn").addEventListener("click", function () { setQueueOpen(true); });
  $("queueClose").addEventListener("click", function () { setQueueOpen(false); });
  $("overlay").addEventListener("click", function () { setQueueOpen(false); closeLyrics(); setAiOpen(false); });

  $("hamburger").addEventListener("click", function () {
    var m = $("mobileMenu");
    var open = m.classList.toggle("open");
    this.setAttribute("aria-expanded", String(open));
  });

  /* Keyboard shortcuts */
  document.addEventListener("keydown", function (e) {
    var tag = (e.target.tagName || "").toLowerCase();
    if (tag === "input" || tag === "select" || tag === "textarea") return;
    if (e.code === "Space") {
      e.preventDefault();
      initVisualizer();
      if (!state.currentId && state.queue.length) playTrack(state.queue[0].id);
      else if (audio.paused) audio.play().catch(function () {}); else audio.pause();
    } else if (e.key === "ArrowRight") playNext(false);
    else if (e.key === "ArrowLeft") playPrev();
    else if (e.key === "l" || e.key === "L") {
      if ($("lyricsPanel").classList.contains("open")) closeLyrics();
      else openLyrics(state.currentId || (state.queue[0] && state.queue[0].id) || TRACKS[0].id);
    }
    else if (e.key === "Escape") { setQueueOpen(false); closeLyrics(); setAiOpen(false); closeDlModal(); }
  });

  /* ================= INIT ================= */
  function updateSummaryStats() {
    var totalSec = TRACKS.reduce(function (s, t) { return s + t.duration; }, 0);
    var totalBytes = TRACKS.reduce(function (s, t) { return s + (t.size || 0); }, 0);
    var genres = TRACKS.map(function (t) { return t.genre; }).filter(function (v, i, a) { return a.indexOf(v) === i; });
    $("statTracks").textContent = TRACKS.length;
    $("statDuration").textContent = fmtTotal(totalSec);
    $("statGenres").textContent = genres.length;
    $("statSize").textContent = fmtBytes(totalBytes);
    $("eyebrowText").textContent = TRACKS.length + " tracks • " + fmtBytes(totalBytes) + " • Free forever";
    $("bannerSub").textContent = "All " + TRACKS.length + " MP3 tracks (" + fmtBytes(totalBytes) + " total), neatly packed with playlist files (.txt & .m3u). One click — no sign-up, no limits.";
    $("footerInfo").textContent = TRACKS.length + " tracks • " + fmtTotal(totalSec) + " • " + fmtBytes(totalBytes) + " • MP3 • No sign-up needed";
  }

  (function init() {
    updateSummaryStats();
    renderGenres();
    renderLibrary();
    updateFavUI();
    updatePlayBtn();
  })();
})();
