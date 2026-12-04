/* Synced lyrics catalog for all 16 Muzik tracks */
const LYRICS = {
  1: [
    { t: 0,  section: "Verse",  text: "City wakes in electric blue" },
    { t: 4,  section: "Verse",  text: "Chasing signals across the avenue" },
    { t: 8,  section: "Verse",  text: "Every heartbeat locks into the glow" },
    { t: 12, section: "Chorus", text: "Neon horizons calling out my name" },
    { t: 16, section: "Chorus", text: "Dancing on frequencies we cannot tame" },
    { t: 20, section: "Outro",  text: "Brighter than the dawn, we light the sky" }
  ],
  2: [
    { t: 0,  section: "Verse",  text: "Headlights cutting through the midnight haze" },
    { t: 4,  section: "Verse",  text: "Chrome reflections of our retro days" },
    { t: 8,  section: "Chorus", text: "Midnight drive, no turning back tonight" },
    { t: 13, section: "Chorus", text: "Cassette spinning under violet light" },
    { t: 18, section: "Outro",  text: "Highway fades into the endless night" }
  ],
  3: [
    { t: 0,  section: "Verse",  text: "Amber shadows stretching cross the floor" },
    { t: 4,  section: "Verse",  text: "Warm breeze drifting through an open door" },
    { t: 9,  section: "Chorus", text: "Hold onto this golden hour slow" },
    { t: 14, section: "Chorus", text: "Let the quiet evening softly flow" },
    { t: 19, section: "Outro",  text: "Resting in the amber afterglow" }
  ],
  4: [
    { t: 0,  section: "Verse",  text: "Silver drops against the windowpane" },
    { t: 4,  section: "Verse",  text: "Footsteps fading down a quiet lane" },
    { t: 9,  section: "Chorus", text: "I hear your echoes in the falling rain" },
    { t: 14, section: "Chorus", text: "Every memory calling once again" },
    { t: 20, section: "Outro",  text: "Softly whispered till the clouds clear out" }
  ],
  5: [
    { t: 0,  section: "Verse",  text: "Feel the bassline rising from the ground" },
    { t: 4,  section: "Verse",  text: "Strobe lights flashing to the heavy sound" },
    { t: 8,  section: "Chorus", text: "Feel the pulse, let the rhythm take control" },
    { t: 13, section: "Chorus", text: "Hands up high, electric in our soul" },
    { t: 18, section: "Outro",  text: "Moving as one until the morning comes" }
  ],
  6: [
    { t: 0,  section: "Verse",  text: "Weightless drifting past the silver moon" },
    { t: 6,  section: "Verse",  text: "Distant galaxies in quiet tune" },
    { t: 12, section: "Chorus", text: "Underneath a sea of silent stars" },
    { t: 18, section: "Chorus", text: "Time dissolves and every world is ours" },
    { t: 23, section: "Outro",  text: "Floating gently through the endless calm" }
  ],
  7: [
    { t: 0,  section: "Verse",  text: "Sparks fly higher in the freezing air" },
    { t: 4,  section: "Verse",  text: "Stand our ground without a single fear" },
    { t: 8,  section: "Chorus", text: "We are fire and ice colliding bright" },
    { t: 13, section: "Chorus", text: "Breaking chains into the roaring night" },
    { t: 18, section: "Outro",  text: "Unstoppable, burning like the sun" }
  ],
  8: [
    { t: 0,  section: "Verse",  text: "Salt and sunlight on a summer shore" },
    { t: 4,  section: "Verse",  text: "Waves are knocking at the harbor door" },
    { t: 8,  section: "Chorus", text: "Catch the rhythm of the ocean breeze" },
    { t: 13, section: "Chorus", text: "Singing freely underneath the palms and trees" },
    { t: 17, section: "Outro",  text: "Blue horizons as far as eyes can see" }
  ],
  9: [
    { t: 0,  section: "Verse",  text: "Concrete skyline shining after dark" },
    { t: 4,  section: "Verse",  text: "Subway rumble and a streetlamp spark" },
    { t: 9,  section: "Chorus", text: "City lights painting gold across the block" },
    { t: 14, section: "Chorus", text: "Got the groove steady ticking like a clock" },
    { t: 18, section: "Outro",  text: "Midnight stories echoing downtown" }
  ],
  10: [
    { t: 0,  section: "Verse",  text: "Golden dunes beneath a crimson sky" },
    { t: 4,  section: "Verse",  text: "Ancient melodies go drifting by" },
    { t: 9,  section: "Chorus", text: "Like a desert rose blooming in the sand" },
    { t: 14, section: "Chorus", text: "Timeless beauty in a sunlit land" },
    { t: 19, section: "Outro",  text: "Warm winds carry songs across the night" }
  ],
  11: [
    { t: 0,  section: "Verse",  text: "Lifting off beyond the atmosphere" },
    { t: 5,  section: "Verse",  text: "Static clears and everything is clear" },
    { t: 10, section: "Chorus", text: "Pull of gravity is pulling me to you" },
    { t: 15, section: "Chorus", text: "Spinning orbits in a deeper shade of blue" },
    { t: 20, section: "Outro",  text: "Zero weight as we cross the outer rim" }
  ],
  12: [
    { t: 0,  section: "Verse",  text: "Slow down baby, let the record spin" },
    { t: 5,  section: "Verse",  text: "Candlelight is dancing on your skin" },
    { t: 10, section: "Chorus", text: "Underneath this velvet sky tonight" },
    { t: 15, section: "Chorus", text: "Every chord is feeling smooth and right" },
    { t: 20, section: "Outro",  text: "Stay right here until the morning breaks" }
  ],
  13: [
    { t: 0,  section: "Verse",  text: "Engines roaring down the open lane" },
    { t: 4,  section: "Verse",  text: "Steel and thunder cutting through the plain" },
    { t: 8,  section: "Chorus", text: "Riding wild along the thunder road" },
    { t: 13, section: "Chorus", text: "Turn it loud and watch the night explode" },
    { t: 18, section: "Outro",  text: "Full speed ahead, never looking back" }
  ],
  14: [
    { t: 0,  section: "Verse",  text: "Folded dreams across a painted sky" },
    { t: 4,  section: "Verse",  text: "Catch the wind and watch the moments fly" },
    { t: 8,  section: "Chorus", text: "We send our paper planes above the town" },
    { t: 12, section: "Chorus", text: "Soaring high, we're never coming down" },
    { t: 16, section: "Outro",  text: "Bright horizons waiting everywhere" }
  ],
  15: [
    { t: 0,  section: "Verse",  text: "Sinking softly where the currents sleep" },
    { t: 6,  section: "Verse",  text: "Hidden wonders in the quiet deep" },
    { t: 12, section: "Chorus", text: "Lost inside the endless deep blue sea" },
    { t: 18, section: "Chorus", text: "Peaceful silence sets the spirit free" },
    { t: 23, section: "Outro",  text: "Stillness shimmering below the waves" }
  ],
  16: [
    { t: 0,  section: "Verse",  text: "First pale ribbon of the morning sun" },
    { t: 5,  section: "Verse",  text: "Coffee brewing and the day's begun" },
    { t: 10, section: "Chorus", text: "Walking easy down on Sunrise Avenue" },
    { t: 15, section: "Chorus", text: "Every step feels brand new with you" },
    { t: 21, section: "Outro",  text: "Golden skies welcoming the day" }
  ]
};

function formatLyricsTxt(track, lines) {
  const header = `${track.title} — ${track.artist} (${track.genre})\n${"=".repeat(36)}\n\n`;
  let lastSection = "";
  const body = (lines || []).map((l) => {
    const prefix = l.section && l.section !== lastSection ? `\n[${l.section}]\n` : "";
    lastSection = l.section || lastSection;
    return `${prefix}${l.text}`;
  }).join("\n").trim();
  return header + body + "\n";
}

function formatLyricsLrc(track, lines) {
  const meta = `[ti:${track.title}]\n[ar:${track.artist}]\n[al:Muzik Library]\n\n`;
  const body = (lines || []).map((l) => {
    const m = Math.floor(l.t / 60);
    const s = (l.t % 60).toFixed(2).padStart(5, "0");
    return `[${String(m).padStart(2, "0")}:${s}]${l.text}`;
  }).join("\n");
  return meta + body + "\n";
}

module.exports = { LYRICS, formatLyricsTxt, formatLyricsLrc };
