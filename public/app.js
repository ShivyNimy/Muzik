/* Muzik — library, multi-select, player, visualizer & ZIP/MP3 downloads */
(function () {
  "use strict";

  /* ================= DATA ================= */
  var TRACKS = [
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

  var LYRICS = {
    "1": [
      {
        "t": 0,
        "section": "Verse",
        "text": "City wakes in electric blue"
      },
      {
        "t": 3,
        "section": "Verse",
        "text": "Chasing signals across the avenue"
      },
      {
        "t": 6,
        "section": "Chorus",
        "text": "Neon horizons calling out my name"
      },
      {
        "t": 10,
        "section": "Chorus",
        "text": "Dancing on frequencies we cannot tame"
      },
      {
        "t": 13,
        "section": "Outro",
        "text": "Brighter than the dawn, we light the sky"
      }
    ],
    "2": [
      {
        "t": 0,
        "section": "Verse",
        "text": "Headlights cutting through the midnight haze"
      },
      {
        "t": 3,
        "section": "Verse",
        "text": "Chrome reflections of our retro days"
      },
      {
        "t": 6,
        "section": "Chorus",
        "text": "Midnight drive, no turning back tonight"
      },
      {
        "t": 9,
        "section": "Chorus",
        "text": "Cassette spinning under violet light"
      },
      {
        "t": 12,
        "section": "Outro",
        "text": "Highway fades into the endless night"
      }
    ],
    "3": [
      {
        "t": 0,
        "section": "Verse",
        "text": "Amber shadows stretching cross the floor"
      },
      {
        "t": 4,
        "section": "Verse",
        "text": "Warm breeze drifting through an open door"
      },
      {
        "t": 8,
        "section": "Chorus",
        "text": "Hold onto this golden hour slow"
      },
      {
        "t": 11,
        "section": "Chorus",
        "text": "Let the quiet evening softly flow"
      },
      {
        "t": 14,
        "section": "Outro",
        "text": "Resting in the amber afterglow"
      }
    ],
    "4": [
      {
        "t": 0,
        "section": "Verse",
        "text": "Silver drops against the windowpane"
      },
      {
        "t": 3,
        "section": "Verse",
        "text": "Footsteps fading down a quiet lane"
      },
      {
        "t": 6,
        "section": "Chorus",
        "text": "I hear your echoes in the falling rain"
      },
      {
        "t": 10,
        "section": "Chorus",
        "text": "Every memory calling once again"
      },
      {
        "t": 13,
        "section": "Outro",
        "text": "Softly whispered till the clouds clear out"
      }
    ],
    "5": [
      {
        "t": 0,
        "section": "Verse",
        "text": "Feel the bassline rising from the ground"
      },
      {
        "t": 3,
        "section": "Verse",
        "text": "Strobe lights flashing to the heavy sound"
      },
      {
        "t": 6,
        "section": "Chorus",
        "text": "Feel the pulse, let the rhythm take control"
      },
      {
        "t": 10,
        "section": "Chorus",
        "text": "Hands up high, electric in our soul"
      },
      {
        "t": 13,
        "section": "Outro",
        "text": "Moving as one until the morning comes"
      }
    ],
    "6": [
      {
        "t": 0,
        "section": "Verse",
        "text": "Weightless drifting past the silver moon"
      },
      {
        "t": 3,
        "section": "Verse",
        "text": "Distant galaxies in quiet tune"
      },
      {
        "t": 6,
        "section": "Chorus",
        "text": "Underneath a sea of silent stars"
      },
      {
        "t": 9,
        "section": "Chorus",
        "text": "Time dissolves and every world is ours"
      },
      {
        "t": 11,
        "section": "Outro",
        "text": "Floating gently through the endless calm"
      }
    ],
    "7": [
      {
        "t": 0,
        "section": "Verse",
        "text": "Sparks fly higher in the freezing air"
      },
      {
        "t": 3,
        "section": "Verse",
        "text": "Stand our ground without a single fear"
      },
      {
        "t": 6,
        "section": "Chorus",
        "text": "We are fire and ice colliding bright"
      },
      {
        "t": 9,
        "section": "Chorus",
        "text": "Breaking chains into the roaring night"
      },
      {
        "t": 12,
        "section": "Outro",
        "text": "Unstoppable, burning like the sun"
      }
    ],
    "8": [
      {
        "t": 0,
        "section": "Verse",
        "text": "Salt and sunlight on a summer shore"
      },
      {
        "t": 3,
        "section": "Verse",
        "text": "Waves are knocking at the harbor door"
      },
      {
        "t": 6,
        "section": "Chorus",
        "text": "Catch the rhythm of the ocean breeze"
      },
      {
        "t": 9,
        "section": "Chorus",
        "text": "Singing freely underneath the palms and trees"
      },
      {
        "t": 11,
        "section": "Outro",
        "text": "Blue horizons as far as eyes can see"
      }
    ],
    "9": [
      {
        "t": 0,
        "section": "Verse",
        "text": "Concrete skyline shining after dark"
      },
      {
        "t": 3,
        "section": "Verse",
        "text": "Subway rumble and a streetlamp spark"
      },
      {
        "t": 6,
        "section": "Chorus",
        "text": "City lights painting gold across the block"
      },
      {
        "t": 10,
        "section": "Chorus",
        "text": "Got the groove steady ticking like a clock"
      },
      {
        "t": 13,
        "section": "Outro",
        "text": "Midnight stories echoing downtown"
      }
    ],
    "10": [
      {
        "t": 0,
        "section": "Verse",
        "text": "Golden dunes beneath a crimson sky"
      },
      {
        "t": 3,
        "section": "Verse",
        "text": "Ancient melodies go drifting by"
      },
      {
        "t": 6,
        "section": "Chorus",
        "text": "Like a desert rose blooming in the sand"
      },
      {
        "t": 9,
        "section": "Chorus",
        "text": "Timeless beauty in a sunlit land"
      },
      {
        "t": 12,
        "section": "Outro",
        "text": "Warm winds carry songs across the night"
      }
    ],
    "11": [
      {
        "t": 0,
        "section": "Verse",
        "text": "Lifting off beyond the atmosphere"
      },
      {
        "t": 4,
        "section": "Verse",
        "text": "Static clears and everything is clear"
      },
      {
        "t": 7,
        "section": "Chorus",
        "text": "Pull of gravity is pulling me to you"
      },
      {
        "t": 11,
        "section": "Chorus",
        "text": "Spinning orbits in a deeper shade of blue"
      },
      {
        "t": 14,
        "section": "Outro",
        "text": "Zero weight as we cross the outer rim"
      }
    ],
    "12": [
      {
        "t": 0,
        "section": "Verse",
        "text": "Slow down baby, let the record spin"
      },
      {
        "t": 4,
        "section": "Verse",
        "text": "Candlelight is dancing on your skin"
      },
      {
        "t": 8,
        "section": "Chorus",
        "text": "Underneath this velvet sky tonight"
      },
      {
        "t": 11,
        "section": "Chorus",
        "text": "Every chord is feeling smooth and right"
      },
      {
        "t": 14,
        "section": "Outro",
        "text": "Stay right here until the morning breaks"
      }
    ],
    "13": [
      {
        "t": 0,
        "section": "Verse",
        "text": "Engines roaring down the open lane"
      },
      {
        "t": 3,
        "section": "Verse",
        "text": "Steel and thunder cutting through the plain"
      },
      {
        "t": 6,
        "section": "Chorus",
        "text": "Riding wild along the thunder road"
      },
      {
        "t": 9,
        "section": "Chorus",
        "text": "Turn it loud and watch the night explode"
      },
      {
        "t": 12,
        "section": "Outro",
        "text": "Full speed ahead, never looking back"
      }
    ],
    "14": [
      {
        "t": 0,
        "section": "Verse",
        "text": "Folded dreams across a painted sky"
      },
      {
        "t": 2,
        "section": "Verse",
        "text": "Catch the wind and watch the moments fly"
      },
      {
        "t": 5,
        "section": "Chorus",
        "text": "We send our paper planes above the town"
      },
      {
        "t": 8,
        "section": "Chorus",
        "text": "Soaring high, we're never coming down"
      },
      {
        "t": 10,
        "section": "Outro",
        "text": "Bright horizons waiting everywhere"
      }
    ],
    "15": [
      {
        "t": 0,
        "section": "Verse",
        "text": "Sinking softly where the currents sleep"
      },
      {
        "t": 3,
        "section": "Verse",
        "text": "Hidden wonders in the quiet deep"
      },
      {
        "t": 6,
        "section": "Chorus",
        "text": "Lost inside the endless deep blue sea"
      },
      {
        "t": 9,
        "section": "Chorus",
        "text": "Peaceful silence sets the spirit free"
      },
      {
        "t": 11,
        "section": "Outro",
        "text": "Stillness shimmering below the waves"
      }
    ],
    "16": [
      {
        "t": 0,
        "section": "Verse",
        "text": "First pale ribbon of the morning sun"
      },
      {
        "t": 3,
        "section": "Verse",
        "text": "Coffee brewing and the day's begun"
      },
      {
        "t": 7,
        "section": "Chorus",
        "text": "Walking easy down on Sunrise Avenue"
      },
      {
        "t": 10,
        "section": "Chorus",
        "text": "Every step feels brand new with you"
      },
      {
        "t": 13,
        "section": "Outro",
        "text": "Golden skies welcoming the day"
      }
    ],
    "17": [
      {
        "t": 0,
        "section": "Verse",
        "text": "Tires smoking on the Tokyo highway curve"
      },
      {
        "t": 3,
        "section": "Verse",
        "text": "Eight-oh-eight shaking every steel reserve"
      },
      {
        "t": 6,
        "section": "Chorus",
        "text": "Tokyo driftin' under crimson neon rain"
      },
      {
        "t": 9,
        "section": "Chorus",
        "text": "Cowbell ringing louder through the midnight lane"
      },
      {
        "t": 12,
        "section": "Outro",
        "text": "Sideways sliding till the redline screams"
      }
    ],
    "18": [
      {
        "t": 0,
        "section": "Verse",
        "text": "Shadows creeping from the basement tape"
      },
      {
        "t": 3,
        "section": "Verse",
        "text": "Heavy bassline with no way to escape"
      },
      {
        "t": 6,
        "section": "Chorus",
        "text": "Nightmare cowbell striking hard and cold"
      },
      {
        "t": 9,
        "section": "Chorus",
        "text": "Memphis spirits in the stereo unfold"
      },
      {
        "t": 12,
        "section": "Outro",
        "text": "Turn the distortion till the speakers blow"
      }
    ],
    "19": [
      {
        "t": 0,
        "section": "Verse",
        "text": "Kick drum bouncing through the midnight street"
      },
      {
        "t": 3,
        "section": "Verse",
        "text": "Automotivo rhythm shaking concrete"
      },
      {
        "t": 6,
        "section": "Chorus",
        "text": "Montagem velocity, faster every bar"
      },
      {
        "t": 9,
        "section": "Chorus",
        "text": "Brazilian phonk echoing inside the car"
      },
      {
        "t": 12,
        "section": "Outro",
        "text": "No brake pedal when the drop hits hard"
      }
    ],
    "20": [
      {
        "t": 0,
        "section": "Verse",
        "text": "Headlights vanish in the mountain fog"
      },
      {
        "t": 3,
        "section": "Verse",
        "text": "Dark cowbell ticking like a racing clock"
      },
      {
        "t": 6,
        "section": "Chorus",
        "text": "Shadow racer flying past the yellow line"
      },
      {
        "t": 9,
        "section": "Chorus",
        "text": "Twin-turbo howling in the dead of night"
      },
      {
        "t": 12,
        "section": "Outro",
        "text": "Ghost in the mirror as the dawn arrives"
      }
    ],
    "21": [
      {
        "t": 0,
        "section": "Verse",
        "text": "Subwoofers rattling the block tonight"
      },
      {
        "t": 3,
        "section": "Verse",
        "text": "Strobe and laser cutting through the hype"
      },
      {
        "t": 6,
        "section": "Chorus",
        "text": "Baile underground, feel the floor collide"
      },
      {
        "t": 10,
        "section": "Chorus",
        "text": "Syncopated rhythm got the crowd alive"
      },
      {
        "t": 13,
        "section": "Outro",
        "text": "Bassline heavy till the sun comes up"
      }
    ],
    "22": [
      {
        "t": 0,
        "section": "Verse",
        "text": "Dusty cassette rolling back to ninety-nine"
      },
      {
        "t": 3,
        "section": "Verse",
        "text": "Purple clouds drifting through a quiet mind"
      },
      {
        "t": 7,
        "section": "Chorus",
        "text": "Memphis tape spinning slow and deep"
      },
      {
        "t": 10,
        "section": "Chorus",
        "text": "Warm Rhodes echoing while the city sleeps"
      },
      {
        "t": 13,
        "section": "Outro",
        "text": "Low-pass shadows fading in the night"
      }
    ],
    "23": [
      {
        "t": 0,
        "section": "Verse",
        "text": "Boost gauge climbing past the warning zone"
      },
      {
        "t": 3,
        "section": "Verse",
        "text": "Eight-oh-eight shaking right down to the bone"
      },
      {
        "t": 6,
        "section": "Chorus",
        "text": "Turbo overdrive, lock into the speed"
      },
      {
        "t": 9,
        "section": "Chorus",
        "text": "Aggressive cowbell is the only fuel we need"
      },
      {
        "t": 12,
        "section": "Outro",
        "text": "Full throttle tearing down the asphalt strip"
      }
    ],
    "24": [
      {
        "t": 0,
        "section": "Verse",
        "text": "Hairpin corners lit in cyan glow"
      },
      {
        "t": 3,
        "section": "Verse",
        "text": "Mountain pass echoing the bass below"
      },
      {
        "t": 6,
        "section": "Chorus",
        "text": "Neon touge runner never slows it down"
      },
      {
        "t": 9,
        "section": "Chorus",
        "text": "Drifting cleanly high above the sleeping town"
      },
      {
        "t": 12,
        "section": "Outro",
        "text": "Spark trails dancing on the midnight ridge"
      }
    ],
    "25": [
      {
        "t": 0,
        "section": "Verse",
        "text": "Rooftop speakers shaking up the hills"
      },
      {
        "t": 3,
        "section": "Verse",
        "text": "Sharp agogo cutting through the chill"
      },
      {
        "t": 6,
        "section": "Chorus",
        "text": "Favela pulse beating loud across the sky"
      },
      {
        "t": 9,
        "section": "Chorus",
        "text": "Hands in the air, watch the tempo fly"
      },
      {
        "t": 12,
        "section": "Outro",
        "text": "Energy rising from the street below"
      }
    ],
    "26": [
      {
        "t": 0,
        "section": "Verse",
        "text": "Raindrops tapping on the tinted glass"
      },
      {
        "t": 4,
        "section": "Verse",
        "text": "Streetlights blurring as the hours pass"
      },
      {
        "t": 8,
        "section": "Chorus",
        "text": "Midnight rain phonk cooling down the flame"
      },
      {
        "t": 11,
        "section": "Chorus",
        "text": "Floating through the static calling out your name"
      },
      {
        "t": 14,
        "section": "Outro",
        "text": "Sub bass humming softly till the storm moves on"
      }
    ],
    "27": [
      {
        "t": 0,
        "section": "Verse",
        "text": "Red eyes glowing in the rearview glass"
      },
      {
        "t": 3,
        "section": "Verse",
        "text": "No hesitation when we hit the gas"
      },
      {
        "t": 6,
        "section": "Chorus",
        "text": "Demon mode activated on the track"
      },
      {
        "t": 9,
        "section": "Chorus",
        "text": "Crushing every limit, never stepping back"
      },
      {
        "t": 12,
        "section": "Outro",
        "text": "Heavy static roaring till the end"
      }
    ],
    "28": [
      {
        "t": 0,
        "section": "Verse",
        "text": "Carbon splitter kissing every curb"
      },
      {
        "t": 3,
        "section": "Verse",
        "text": "Midnight silence ready to disturb"
      },
      {
        "t": 6,
        "section": "Chorus",
        "text": "Apex runner chasing down the crown"
      },
      {
        "t": 9,
        "section": "Chorus",
        "text": "Fastest cowbell rhythm in the underground"
      },
      {
        "t": 12,
        "section": "Outro",
        "text": "Checkered flag waving in the neon haze"
      }
    ],
    "29": [
      {
        "t": 0,
        "section": "Verse",
        "text": "Eyes lock steady across the crowded floor"
      },
      {
        "t": 3,
        "section": "Verse",
        "text": "Got that rhythm leaving everybody wanting more"
      },
      {
        "t": 6,
        "section": "Chorus",
        "text": "No mercy tonight, dance until the dawn"
      },
      {
        "t": 9,
        "section": "Chorus",
        "text": "Feel the tropical beat pull us right along"
      },
      {
        "t": 11,
        "section": "Outro",
        "text": "No lie, this moment belongs to us"
      }
    ],
    "30": [
      {
        "t": 0,
        "section": "Verse",
        "text": "Two AM phone buzzing on the nightstand"
      },
      {
        "t": 4,
        "section": "Verse",
        "text": "Velvet shadows falling cross the room"
      },
      {
        "t": 8,
        "section": "Chorus",
        "text": "Afterhours call, whisper on the line"
      },
      {
        "t": 11,
        "section": "Chorus",
        "text": "All the city fading when your voice meets mine"
      },
      {
        "t": 14,
        "section": "Outro",
        "text": "Slow R&B playing till the morning light"
      }
    ],
    "31": [
      {
        "t": 0,
        "section": "Verse",
        "text": "Started from the bottom with a melody and pen"
      },
      {
        "t": 3,
        "section": "Verse",
        "text": "Now the whole arena singing every word again"
      },
      {
        "t": 6,
        "section": "Chorus",
        "text": "Crown and gold, we built it brick by brick"
      },
      {
        "t": 10,
        "section": "Chorus",
        "text": "Every bass drop hitting heavy and slick"
      },
      {
        "t": 13,
        "section": "Outro",
        "text": "Standing tall beneath the spotlight shine"
      }
    ],
    "32": [
      {
        "t": 0,
        "section": "Verse",
        "text": "Mirrorball spinning diamonds on the wall"
      },
      {
        "t": 3,
        "section": "Verse",
        "text": "Every heartbeat answering the disco call"
      },
      {
        "t": 7,
        "section": "Chorus",
        "text": "Caught in starlight fever, shining so bright"
      },
      {
        "t": 11,
        "section": "Chorus",
        "text": "Nothing gonna stop us moving tonight"
      },
      {
        "t": 14,
        "section": "Outro",
        "text": "Dancing on clouds until the stars fade out"
      }
    ],
    "33": [
      {
        "t": 0,
        "section": "Verse",
        "text": "Cold streets glistening under London rain"
      },
      {
        "t": 3,
        "section": "Verse",
        "text": "Sliding basslines echoing down the lane"
      },
      {
        "t": 6,
        "section": "Chorus",
        "text": "Keep your head high when the nights grow long"
      },
      {
        "t": 9,
        "section": "Chorus",
        "text": "Turning every struggle into power in a song"
      },
      {
        "t": 12,
        "section": "Outro",
        "text": "Footsteps steady through the midnight mist"
      }
    ],
    "34": [
      {
        "t": 0,
        "section": "Verse",
        "text": "Sparks jump fast when our shadows meet"
      },
      {
        "t": 3,
        "section": "Verse",
        "text": "Hundred twenty-six beats underneath our feet"
      },
      {
        "t": 6,
        "section": "Chorus",
        "text": "Electric love running through every wire"
      },
      {
        "t": 10,
        "section": "Chorus",
        "text": "Turning up the voltage, taking us higher"
      },
      {
        "t": 13,
        "section": "Outro",
        "text": "Glowing together in the festival light"
      }
    ],
    "35": [
      {
        "t": 0,
        "section": "Verse",
        "text": "Paper tickets tucked inside my faded coat"
      },
      {
        "t": 3,
        "section": "Verse",
        "text": "Acoustic chords ringing out a hopeful note"
      },
      {
        "t": 6,
        "section": "Chorus",
        "text": "Even with a broken halo we still shine"
      },
      {
        "t": 9,
        "section": "Chorus",
        "text": "Learning how to leave the heavy days behind"
      },
      {
        "t": 12,
        "section": "Outro",
        "text": "Tomorrow waits beyond the silver sky"
      }
    ],
    "36": [
      {
        "t": 0,
        "section": "Verse",
        "text": "Pack our bags and chase the horizon line"
      },
      {
        "t": 3,
        "section": "Verse",
        "text": "Leaving every worry and doubt behind"
      },
      {
        "t": 6,
        "section": "Chorus",
        "text": "We are runaway lights burning through the dark"
      },
      {
        "t": 10,
        "section": "Chorus",
        "text": "Every open highway starts with just one spark"
      },
      {
        "t": 13,
        "section": "Outro",
        "text": "Wide awake and chasing down the sun"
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
    var genres = ["All", "🔥 All Phonk"].concat(TRACKS.map(function (t) { return t.genre; }).filter(function (v, i, a) { return a.indexOf(v) === i; }).sort());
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
            '<div class="track-meta"><span>⏱ ' + fmtTime(t.duration) + '</span><span>• ' + fmtBytes(t.size) + '</span><span>• MP3</span></div>' +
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

    fetch(apiEndpoint, { signal: signal })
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
    var lines = LYRICS[id] || [];
    $("lyricsCover").src = t.cover;
    $("lyricsGenre").textContent = t.genre;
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

  function setLyricsOpen(open, id) {
    if (open) {
      setQueueOpen(false);
      var targetId = id || state.currentId || (state.queue[0] && state.queue[0].id) || TRACKS[0].id;
      renderLyrics(targetId);
    }
    $("lyricsPanel").classList.toggle("open", open);
    $("lyricsPanel").setAttribute("aria-hidden", String(!open));
    $("overlay").classList.toggle("show", open || $("queuePanel").classList.contains("open"));
    $("playerLyrics").classList.toggle("active", open);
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

  /* ================= QUEUE / MENU ================= */
  function setQueueOpen(open) {
    if (open) {
      $("lyricsPanel").classList.remove("open");
      $("lyricsPanel").setAttribute("aria-hidden", "true");
      $("playerLyrics").classList.remove("active");
    }
    $("queuePanel").classList.toggle("open", open);
    $("overlay").classList.toggle("show", open || $("lyricsPanel").classList.contains("open"));
    $("queuePanel").setAttribute("aria-hidden", String(!open));
  }
  $("queueBtn").addEventListener("click", function () { setQueueOpen(true); });
  $("queueClose").addEventListener("click", function () { setQueueOpen(false); });
  $("overlay").addEventListener("click", function () { setQueueOpen(false); closeLyrics(); });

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
    else if (e.key === "Escape") { setQueueOpen(false); closeLyrics(); closeDlModal(); }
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
