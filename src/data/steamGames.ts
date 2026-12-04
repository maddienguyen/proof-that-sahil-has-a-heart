import type { SteamGame } from '../types';

export const STEAM_GAMES: SteamGame[] = [
  {
    id: 'steam-we-were-here',
    title: 'We Were Here',
    steamUrl: 'https://store.steampowered.com/app/582500',
    ratingSummary: 'Very Positive (~89% of ~33,700+ reviews)',
    priceNote: 'Free to Play ($0)',
    playMode: 'online-coop',
    playModeLabel: 'Native Online 2P Co-op',
    chaosRating: 4,
    vibeTags: ['Walkie-Talkie', 'Strictly 2P', 'Jester Castle'],
    whyWeird:
      'One partner plays the trapped Explorer dodging sinister Jester traps inside Castle Rock while the other plays the Librarian surrounded by cryptic scrolls. Your only link is a one-way push-to-talk walkie-talkie, turning bizarre symbol puzzles into frantic panic comedy.',
    dateChallenge:
      'Mute Discord and talk ONLY through the in-game walkie-talkie, ending every sentence with "Over" — then swap roles for run two.',
    estimatedSession: '60 min',
    energyPower: 25,
  },
  {
    id: 'steam-muck',
    title: 'Muck',
    steamUrl: 'https://store.steampowered.com/app/1625450',
    ratingSummary: 'Very Positive (~93% of ~172,000+ reviews)',
    priceNote: 'Free to Play ($0)',
    playMode: 'online-coop',
    playModeLabel: 'Native Online Co-op',
    chaosRating: 5,
    vibeTags: ['Cursed Survival', 'Boss Ambush', 'Zero Tutorial'],
    whyWeird:
      'Built by YouTuber Dani on a viewer dare, Muck dumps both of you onto a cursed low-poly island with zero tutorial to punch trees and stack absurd totem buffs. By night, goofy-yet-deadly giant bosses ambush your shack while you scramble to fix a stranded boat.',
    dateChallenge:
      'Every suspicious shrine or combat totem you spot MUST be activated right away, no matter how unprepared your gear is.',
    estimatedSession: '45–60 min',
    energyPower: 25,
  },
  {
    id: 'steam-moonbase-alpha',
    title: 'Moonbase Alpha',
    steamUrl: 'https://store.steampowered.com/app/39000',
    ratingSummary: 'Very Positive (~90%–91% of ~12,800+ reviews)',
    priceNote: 'Free to Play ($0)',
    playMode: 'online-coop',
    playModeLabel: 'Native Online Co-op',
    chaosRating: 5,
    vibeTags: ['Astronaut TTS', 'Moon Repair', 'Comedy Chaos'],
    whyWeird:
      'NASA funded a serious lunar repair sim in 2010, only for the internet to discover its unhinged text-to-speech synth chanting "aeiou", "john madden", and pitch-shifted opera while oxygen tanks explode. Fixing solar panels while your partner’s astronaut sings cursed robot songs is pure comedy.',
    dateChallenge:
      'Zero speaking on voice chat — every instruction, panic callout, and compliment has to be typed through the in-game astronaut TTS robot.',
    estimatedSession: '30–45 min',
    energyPower: 20,
  },
  {
    id: 'steam-cheese-rolling',
    title: 'Cheese Rolling',
    steamUrl: 'https://store.steampowered.com/app/3809440',
    ratingSummary: 'Very Positive (~91%–94% of ~400+ reviews)',
    priceNote: 'Free to Play ($0)',
    playMode: 'online-coop',
    playModeLabel: 'Native Online PvP + Voice',
    chaosRating: 5,
    vibeTags: ['Ragdoll Stunt', 'Living Cheese', 'Proximity Chat'],
    whyWeird:
      'Based on England’s real Cooper’s Hill stunt, you sprint down a violently steep hill after a runaway wheel of cheese before ragdoll gravity instantly flips you head-over-heels. You can even play AS the living cheese wheel itself, dodging tumbling rivals in proximity chat.',
    dateChallenge:
      'Play 3 rounds as runners and 1 round with one partner as the Living Cheese — whoever wipes out first owes the other a dramatic slow-motion commentary.',
    estimatedSession: '25–40 min',
    energyPower: 20,
  },
  {
    id: 'steam-cry-of-fear',
    title: 'Cry of Fear',
    steamUrl: 'https://store.steampowered.com/app/223710',
    ratingSummary: 'Very Positive (~88% of ~89,000+ reviews)',
    priceNote: 'Free to Play ($0)',
    playMode: 'online-coop',
    playModeLabel: 'Native Online Co-op (2–4P)',
    chaosRating: 4,
    vibeTags: ['Cult Horror', 'Co-op Campaign', 'Late Night'],
    whyWeird:
      'Born as a Half-Life mod turned cult horror icon, Cry of Fear drops both of you into bleak, hallucinated Swedish streets and subways packed with bizarre limb monsters. Splitting limited flashlight beams and panic-healing syringes turns grim horror into late-night co-op bonding.',
    dateChallenge:
      'Turn all room lights off and pick one "Designated Point-Man" who has to open every creepy door first while the other runs flashlight backup.',
    estimatedSession: '60–90 min',
    energyPower: 25,
  },
  {
    id: 'steam-the-looker',
    title: 'The Looker',
    steamUrl: 'https://store.steampowered.com/app/1985690/The_Looker/',
    ratingSummary: 'Overwhelmingly Positive (~97% of ~16,000+ reviews)',
    priceNote: 'Free to Play ($0)',
    playMode: 'screenshare-copilot',
    playModeLabel: 'Live Screenshare Co-Pilot',
    chaosRating: 4,
    vibeTags: ['Parody Puzzle', '55+ Gags', 'Anti-Logic'],
    whyWeird:
      'A brilliantly stupid, 55+ puzzle parody of The Witness where serene island mazes repeatedly break their own rules just to troll you. Between nonsensical line puzzles and fake-philosophical audio logs, it plays like a comedy special disguised as a brainteaser.',
    dateChallenge:
      'The person holding the mouse cannot draw a single line unless the Co-Pilot verbally calls out every turn ("left, squiggle, stop!").',
    estimatedSession: '60 min',
    energyPower: 20,
  },
  {
    id: 'steam-pineapple-on-pizza',
    title: 'Pineapple on pizza',
    steamUrl: 'https://store.steampowered.com/app/2263010/Pineapple_on_pizza/',
    ratingSummary: 'Overwhelmingly Positive (~95%–97% of ~25,000+ reviews)',
    priceNote: 'Free to Play ($0)',
    playMode: 'screenshare-copilot',
    playModeLabel: 'Live Screenshare Co-Pilot',
    chaosRating: 5,
    vibeTags: ['15-Min Opener', 'Shock Comedy', 'Zero Spoilers'],
    whyWeird:
      'You wander around a blissfully sunny island packed with goofy low-poly locals dancing nonstop to upbeat music. Halfway through, an absurd pineapple-triggered disaster flips the entire vibe into darkly hilarious musical pandemonium.',
    dateChallenge:
      'Whoever hasn’t seen it must screenshare completely blind without reading Steam tags first, while the other watches webcam for the exact moment they shout "WAIT WHAT?!".',
    estimatedSession: '15 min',
    energyPower: 15,
  },
  {
    id: 'steam-how-fish-is-made',
    title: 'How Fish Is Made',
    steamUrl: 'https://store.steampowered.com/app/1854430',
    ratingSummary: 'Overwhelmingly Positive (~95% of ~5,790+ reviews)',
    priceNote: 'Free to Play ($0 + free DLC)',
    playMode: 'screenshare-copilot',
    playModeLabel: 'Live Screenshare Co-Pilot',
    chaosRating: 5,
    vibeTags: ['Sardine Surreal', 'Singing Worm', 'Katamari DLC'],
    whyWeird:
      'From the creators of Mouthwashing, you flop around as a wet sardine inside a surreal industrial machine debating other fish on whether to go UP or DOWN. Includes a singing parasitic worm inside a fish’s mouth plus a free Katamari-style DLC.',
    dateChallenge:
      'Every time another fish asks "UP or DOWN?", take 10 seconds to argue your case before locking in the choice — then boot the free DLC right after.',
    estimatedSession: '25–35 min',
    energyPower: 20,
  },
  {
    id: 'steam-babbdi',
    title: 'BABBDI',
    steamUrl: 'https://store.steampowered.com/app/2240530',
    ratingSummary: 'Overwhelmingly Positive (~97% of ~8,983+ reviews)',
    priceNote: 'Free to Play ($0)',
    playMode: 'screenshare-copilot',
    playModeLabel: 'Live Screenshare Co-Pilot',
    chaosRating: 4,
    vibeTags: ['Brutalist City', 'Trumpet Toy', 'Zero Combat'],
    whyWeird:
      'You wake up inside a towering, bleak concrete city with zero combat and one goal: get out. Along the way, strange locals hand you weird toys — a climbing pickaxe, baseball bat, motorcycle, and trumpet — to scale impossible architecture.',
    dateChallenge:
      'Whenever the trumpet is equipped, the Co-Pilot gets to call mandatory "TRUMPET CHECK" honks right in front of every weird local you meet.',
    estimatedSession: '30–45 min',
    energyPower: 20,
  },
  {
    id: 'steam-samsara-room',
    title: 'Samsara Room',
    steamUrl: 'https://store.steampowered.com/app/1281800',
    ratingSummary: 'Overwhelmingly Positive (~94%–97% of ~10,000+ reviews)',
    priceNote: 'Free to Play ($0)',
    playMode: 'screenshare-copilot',
    playModeLabel: 'Live Screenshare Co-Pilot',
    chaosRating: 4,
    vibeTags: ['Rusty Lake', 'Animal Morphs', 'Escape Room'],
    whyWeird:
      'Rusty Lake’s surreal escape room traps you in a strange chamber where feeding objects into an altar and turning a grandfather clock turns you into a worm, fish, gecko, and giant bird. Each bizarre animal shape changes the physics and clues inside the very same room.',
    dateChallenge:
      'Zero walkthroughs allowed — every clock hand setting and creepy animal offering must be figured out loud together over screenshare.',
    estimatedSession: '45 min',
    energyPower: 20,
  },
];
