/* Synced lyrics catalog for all 36 Muzik tracks (Phonk + English multi-genre) */
const LYRICS = {
  1: [
    { t: 0,  section: "Verse",  text: "City wakes in electric blue" },
    { t: 3,  section: "Verse",  text: "Chasing signals across the avenue" },
    { t: 6,  section: "Chorus", text: "Neon horizons calling out my name" },
    { t: 10, section: "Chorus", text: "Dancing on frequencies we cannot tame" },
    { t: 13, section: "Outro",  text: "Brighter than the dawn, we light the sky" }
  ],
  2: [
    { t: 0,  section: "Verse",  text: "Headlights cutting through the midnight haze" },
    { t: 3,  section: "Verse",  text: "Chrome reflections of our retro days" },
    { t: 6,  section: "Chorus", text: "Midnight drive, no turning back tonight" },
    { t: 9,  section: "Chorus", text: "Cassette spinning under violet light" },
    { t: 12, section: "Outro",  text: "Highway fades into the endless night" }
  ],
  3: [
    { t: 0,  section: "Verse",  text: "Amber shadows stretching cross the floor" },
    { t: 4,  section: "Verse",  text: "Warm breeze drifting through an open door" },
    { t: 8,  section: "Chorus", text: "Hold onto this golden hour slow" },
    { t: 11, section: "Chorus", text: "Let the quiet evening softly flow" },
    { t: 14, section: "Outro",  text: "Resting in the amber afterglow" }
  ],
  4: [
    { t: 0,  section: "Verse",  text: "Silver drops against the windowpane" },
    { t: 3,  section: "Verse",  text: "Footsteps fading down a quiet lane" },
    { t: 6,  section: "Chorus", text: "I hear your echoes in the falling rain" },
    { t: 10, section: "Chorus", text: "Every memory calling once again" },
    { t: 13, section: "Outro",  text: "Softly whispered till the clouds clear out" }
  ],
  5: [
    { t: 0,  section: "Verse",  text: "Feel the bassline rising from the ground" },
    { t: 3,  section: "Verse",  text: "Strobe lights flashing to the heavy sound" },
    { t: 6,  section: "Chorus", text: "Feel the pulse, let the rhythm take control" },
    { t: 10, section: "Chorus", text: "Hands up high, electric in our soul" },
    { t: 13, section: "Outro",  text: "Moving as one until the morning comes" }
  ],
  6: [
    { t: 0,  section: "Verse",  text: "Weightless drifting past the silver moon" },
    { t: 3,  section: "Verse",  text: "Distant galaxies in quiet tune" },
    { t: 6,  section: "Chorus", text: "Underneath a sea of silent stars" },
    { t: 9,  section: "Chorus", text: "Time dissolves and every world is ours" },
    { t: 11, section: "Outro",  text: "Floating gently through the endless calm" }
  ],
  7: [
    { t: 0,  section: "Verse",  text: "Sparks fly higher in the freezing air" },
    { t: 3,  section: "Verse",  text: "Stand our ground without a single fear" },
    { t: 6,  section: "Chorus", text: "We are fire and ice colliding bright" },
    { t: 9,  section: "Chorus", text: "Breaking chains into the roaring night" },
    { t: 12, section: "Outro",  text: "Unstoppable, burning like the sun" }
  ],
  8: [
    { t: 0,  section: "Verse",  text: "Salt and sunlight on a summer shore" },
    { t: 3,  section: "Verse",  text: "Waves are knocking at the harbor door" },
    { t: 6,  section: "Chorus", text: "Catch the rhythm of the ocean breeze" },
    { t: 9,  section: "Chorus", text: "Singing freely underneath the palms and trees" },
    { t: 11, section: "Outro",  text: "Blue horizons as far as eyes can see" }
  ],
  9: [
    { t: 0,  section: "Verse",  text: "Concrete skyline shining after dark" },
    { t: 3,  section: "Verse",  text: "Subway rumble and a streetlamp spark" },
    { t: 6,  section: "Chorus", text: "City lights painting gold across the block" },
    { t: 10, section: "Chorus", text: "Got the groove steady ticking like a clock" },
    { t: 13, section: "Outro",  text: "Midnight stories echoing downtown" }
  ],
  10: [
    { t: 0,  section: "Verse",  text: "Golden dunes beneath a crimson sky" },
    { t: 3,  section: "Verse",  text: "Ancient melodies go drifting by" },
    { t: 6,  section: "Chorus", text: "Like a desert rose blooming in the sand" },
    { t: 9,  section: "Chorus", text: "Timeless beauty in a sunlit land" },
    { t: 12, section: "Outro",  text: "Warm winds carry songs across the night" }
  ],
  11: [
    { t: 0,  section: "Verse",  text: "Lifting off beyond the atmosphere" },
    { t: 4,  section: "Verse",  text: "Static clears and everything is clear" },
    { t: 7,  section: "Chorus", text: "Pull of gravity is pulling me to you" },
    { t: 11, section: "Chorus", text: "Spinning orbits in a deeper shade of blue" },
    { t: 14, section: "Outro",  text: "Zero weight as we cross the outer rim" }
  ],
  12: [
    { t: 0,  section: "Verse",  text: "Slow down baby, let the record spin" },
    { t: 4,  section: "Verse",  text: "Candlelight is dancing on your skin" },
    { t: 8,  section: "Chorus", text: "Underneath this velvet sky tonight" },
    { t: 11, section: "Chorus", text: "Every chord is feeling smooth and right" },
    { t: 14, section: "Outro",  text: "Stay right here until the morning breaks" }
  ],
  13: [
    { t: 0,  section: "Verse",  text: "Engines roaring down the open lane" },
    { t: 3,  section: "Verse",  text: "Steel and thunder cutting through the plain" },
    { t: 6,  section: "Chorus", text: "Riding wild along the thunder road" },
    { t: 9,  section: "Chorus", text: "Turn it loud and watch the night explode" },
    { t: 12, section: "Outro",  text: "Full speed ahead, never looking back" }
  ],
  14: [
    { t: 0,  section: "Verse",  text: "Folded dreams across a painted sky" },
    { t: 2,  section: "Verse",  text: "Catch the wind and watch the moments fly" },
    { t: 5,  section: "Chorus", text: "We send our paper planes above the town" },
    { t: 8,  section: "Chorus", text: "Soaring high, we're never coming down" },
    { t: 10, section: "Outro",  text: "Bright horizons waiting everywhere" }
  ],
  15: [
    { t: 0,  section: "Verse",  text: "Sinking softly where the currents sleep" },
    { t: 3,  section: "Verse",  text: "Hidden wonders in the quiet deep" },
    { t: 6,  section: "Chorus", text: "Lost inside the endless deep blue sea" },
    { t: 9,  section: "Chorus", text: "Peaceful silence sets the spirit free" },
    { t: 11, section: "Outro",  text: "Stillness shimmering below the waves" }
  ],
  16: [
    { t: 0,  section: "Verse",  text: "First pale ribbon of the morning sun" },
    { t: 3,  section: "Verse",  text: "Coffee brewing and the day's begun" },
    { t: 7,  section: "Chorus", text: "Walking easy down on Sunrise Avenue" },
    { t: 10, section: "Chorus", text: "Every step feels brand new with you" },
    { t: 13, section: "Outro",  text: "Golden skies welcoming the day" }
  ],
  17: [
    { t: 0,  section: "Verse",  text: "Tires smoking on the Tokyo highway curve" },
    { t: 3,  section: "Verse",  text: "Eight-oh-eight shaking every steel reserve" },
    { t: 6,  section: "Chorus", text: "Tokyo driftin' under crimson neon rain" },
    { t: 9,  section: "Chorus", text: "Cowbell ringing louder through the midnight lane" },
    { t: 12, section: "Outro",  text: "Sideways sliding till the redline screams" }
  ],
  18: [
    { t: 0,  section: "Verse",  text: "Shadows creeping from the basement tape" },
    { t: 3,  section: "Verse",  text: "Heavy bassline with no way to escape" },
    { t: 6,  section: "Chorus", text: "Nightmare cowbell striking hard and cold" },
    { t: 9,  section: "Chorus", text: "Memphis spirits in the stereo unfold" },
    { t: 12, section: "Outro",  text: "Turn the distortion till the speakers blow" }
  ],
  19: [
    { t: 0,  section: "Verse",  text: "Kick drum bouncing through the midnight street" },
    { t: 3,  section: "Verse",  text: "Automotivo rhythm shaking concrete" },
    { t: 6,  section: "Chorus", text: "Montagem velocity, faster every bar" },
    { t: 9,  section: "Chorus", text: "Brazilian phonk echoing inside the car" },
    { t: 12, section: "Outro",  text: "No brake pedal when the drop hits hard" }
  ],
  20: [
    { t: 0,  section: "Verse",  text: "Headlights vanish in the mountain fog" },
    { t: 3,  section: "Verse",  text: "Dark cowbell ticking like a racing clock" },
    { t: 6,  section: "Chorus", text: "Shadow racer flying past the yellow line" },
    { t: 9,  section: "Chorus", text: "Twin-turbo howling in the dead of night" },
    { t: 12, section: "Outro",  text: "Ghost in the mirror as the dawn arrives" }
  ],
  21: [
    { t: 0,  section: "Verse",  text: "Subwoofers rattling the block tonight" },
    { t: 3,  section: "Verse",  text: "Strobe and laser cutting through the hype" },
    { t: 6,  section: "Chorus", text: "Baile underground, feel the floor collide" },
    { t: 10, section: "Chorus", text: "Syncopated rhythm got the crowd alive" },
    { t: 13, section: "Outro",  text: "Bassline heavy till the sun comes up" }
  ],
  22: [
    { t: 0,  section: "Verse",  text: "Dusty cassette rolling back to ninety-nine" },
    { t: 3,  section: "Verse",  text: "Purple clouds drifting through a quiet mind" },
    { t: 7,  section: "Chorus", text: "Memphis tape spinning slow and deep" },
    { t: 10, section: "Chorus", text: "Warm Rhodes echoing while the city sleeps" },
    { t: 13, section: "Outro",  text: "Low-pass shadows fading in the night" }
  ],
  23: [
    { t: 0,  section: "Verse",  text: "Boost gauge climbing past the warning zone" },
    { t: 3,  section: "Verse",  text: "Eight-oh-eight shaking right down to the bone" },
    { t: 6,  section: "Chorus", text: "Turbo overdrive, lock into the speed" },
    { t: 9,  section: "Chorus", text: "Aggressive cowbell is the only fuel we need" },
    { t: 12, section: "Outro",  text: "Full throttle tearing down the asphalt strip" }
  ],
  24: [
    { t: 0,  section: "Verse",  text: "Hairpin corners lit in cyan glow" },
    { t: 3,  section: "Verse",  text: "Mountain pass echoing the bass below" },
    { t: 6,  section: "Chorus", text: "Neon touge runner never slows it down" },
    { t: 9,  section: "Chorus", text: "Drifting cleanly high above the sleeping town" },
    { t: 12, section: "Outro",  text: "Spark trails dancing on the midnight ridge" }
  ],
  25: [
    { t: 0,  section: "Verse",  text: "Rooftop speakers shaking up the hills" },
    { t: 3,  section: "Verse",  text: "Sharp agogo cutting through the chill" },
    { t: 6,  section: "Chorus", text: "Favela pulse beating loud across the sky" },
    { t: 9,  section: "Chorus", text: "Hands in the air, watch the tempo fly" },
    { t: 12, section: "Outro",  text: "Energy rising from the street below" }
  ],
  26: [
    { t: 0,  section: "Verse",  text: "Raindrops tapping on the tinted glass" },
    { t: 4,  section: "Verse",  text: "Streetlights blurring as the hours pass" },
    { t: 8,  section: "Chorus", text: "Midnight rain phonk cooling down the flame" },
    { t: 11, section: "Chorus", text: "Floating through the static calling out your name" },
    { t: 14, section: "Outro",  text: "Sub bass humming softly till the storm moves on" }
  ],
  27: [
    { t: 0,  section: "Verse",  text: "Red eyes glowing in the rearview glass" },
    { t: 3,  section: "Verse",  text: "No hesitation when we hit the gas" },
    { t: 6,  section: "Chorus", text: "Demon mode activated on the track" },
    { t: 9,  section: "Chorus", text: "Crushing every limit, never stepping back" },
    { t: 12, section: "Outro",  text: "Heavy static roaring till the end" }
  ],
  28: [
    { t: 0,  section: "Verse",  text: "Carbon splitter kissing every curb" },
    { t: 3,  section: "Verse",  text: "Midnight silence ready to disturb" },
    { t: 6,  section: "Chorus", text: "Apex runner chasing down the crown" },
    { t: 9,  section: "Chorus", text: "Fastest cowbell rhythm in the underground" },
    { t: 12, section: "Outro",  text: "Checkered flag waving in the neon haze" }
  ],
  29: [
    { t: 0,  section: "Verse",  text: "Eyes lock steady across the crowded floor" },
    { t: 3,  section: "Verse",  text: "Got that rhythm leaving everybody wanting more" },
    { t: 6,  section: "Chorus", text: "No mercy tonight, dance until the dawn" },
    { t: 9,  section: "Chorus", text: "Feel the tropical beat pull us right along" },
    { t: 11, section: "Outro",  text: "No lie, this moment belongs to us" }
  ],
  30: [
    { t: 0,  section: "Verse",  text: "Two AM phone buzzing on the nightstand" },
    { t: 4,  section: "Verse",  text: "Velvet shadows falling cross the room" },
    { t: 8,  section: "Chorus", text: "Afterhours call, whisper on the line" },
    { t: 11, section: "Chorus", text: "All the city fading when your voice meets mine" },
    { t: 14, section: "Outro",  text: "Slow R&B playing till the morning light" }
  ],
  31: [
    { t: 0,  section: "Verse",  text: "Started from the bottom with a melody and pen" },
    { t: 3,  section: "Verse",  text: "Now the whole arena singing every word again" },
    { t: 6,  section: "Chorus", text: "Crown and gold, we built it brick by brick" },
    { t: 10, section: "Chorus", text: "Every bass drop hitting heavy and slick" },
    { t: 13, section: "Outro",  text: "Standing tall beneath the spotlight shine" }
  ],
  32: [
    { t: 0,  section: "Verse",  text: "Mirrorball spinning diamonds on the wall" },
    { t: 3,  section: "Verse",  text: "Every heartbeat answering the disco call" },
    { t: 7,  section: "Chorus", text: "Caught in starlight fever, shining so bright" },
    { t: 11, section: "Chorus", text: "Nothing gonna stop us moving tonight" },
    { t: 14, section: "Outro",  text: "Dancing on clouds until the stars fade out" }
  ],
  33: [
    { t: 0,  section: "Verse",  text: "Cold streets glistening under London rain" },
    { t: 3,  section: "Verse",  text: "Sliding basslines echoing down the lane" },
    { t: 6,  section: "Chorus", text: "Keep your head high when the nights grow long" },
    { t: 9,  section: "Chorus", text: "Turning every struggle into power in a song" },
    { t: 12, section: "Outro",  text: "Footsteps steady through the midnight mist" }
  ],
  34: [
    { t: 0,  section: "Verse",  text: "Sparks jump fast when our shadows meet" },
    { t: 3,  section: "Verse",  text: "Hundred twenty-six beats underneath our feet" },
    { t: 6,  section: "Chorus", text: "Electric love running through every wire" },
    { t: 10, section: "Chorus", text: "Turning up the voltage, taking us higher" },
    { t: 13, section: "Outro",  text: "Glowing together in the festival light" }
  ],
  35: [
    { t: 0,  section: "Verse",  text: "Paper tickets tucked inside my faded coat" },
    { t: 3,  section: "Verse",  text: "Acoustic chords ringing out a hopeful note" },
    { t: 6,  section: "Chorus", text: "Even with a broken halo we still shine" },
    { t: 9,  section: "Chorus", text: "Learning how to leave the heavy days behind" },
    { t: 12, section: "Outro",  text: "Tomorrow waits beyond the silver sky" }
  ],
  36: [
    { t: 0,  section: "Verse",  text: "Pack our bags and chase the horizon line" },
    { t: 3,  section: "Verse",  text: "Leaving every worry and doubt behind" },
    { t: 6,  section: "Chorus", text: "We are runaway lights burning through the dark" },
    { t: 10, section: "Chorus", text: "Every open highway starts with just one spark" },
    { t: 13, section: "Outro",  text: "Wide awake and chasing down the sun" }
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
