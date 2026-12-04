import type { SteamGame } from '../types';

export const STEAM_GAMES: SteamGame[] = [
  {
    id: 'steam-fps-chess',
    title: 'FPS Chess',
    steamUrl: 'https://store.steampowered.com/app/2021910/FPS_Chess/',
    ratingSummary: 'Very Positive (~85% of 31,600+ reviews)',
    priceNote: 'Free to Play ($0, zero paywall)',
    playMode: 'online-coop',
    playModeLabel: 'Native Online 1v1 Multiplayer',
    chaosRating: 5,
    vibeTags: ['Chess-FPS', '1v1 Arena', 'Unhinged'],
    whyWeird:
      'Starts like polite turn-based chess — until anyone captures a piece. Every capture yanks both of you into a 3D first-person shooter arena where Queens wield machine guns, Rooks snipe, Knights dash-explode, and a humble Pawn can pull off a humiliating upset kill to steal a Queen’s square.',
    dateChallenge:
      '"Arc Reactor Gambit": Whenever a Pawn challenges a Rook or Queen, the underdog picks a mandatory Victory Trash-Talk Mandate (e.g., loser must deliver a robotic J.A.R.V.I.S. apology before their next move).',
    estimatedSession: '30–45 min',
    energyPower: 20,
  },
  {
    id: 'steam-we-were-here',
    title: 'We Were Here',
    steamUrl: 'https://store.steampowered.com/app/582500/We_Were_Here/',
    ratingSummary: 'Very Positive (~89% of 33,700+ reviews)',
    priceNote: 'Free to Play ($0, standalone original)',
    playMode: 'online-coop',
    playModeLabel: 'Native Online 2-Player Co-op',
    chaosRating: 4,
    vibeTags: ['Walkie-Talkie', 'Strictly 2P', 'Escape Horror'],
    whyWeird:
      'You wake up separated inside Castle Rock, an eerie Antarctic fortress haunted by a sinister Jester. One plays the trapped Explorer facing symbol walls and lethal chambers while the other is the Librarian locked away with cryptic scrolls — connected ONLY by a push-to-talk walkie-talkie where you cannot speak at the same time.',
    dateChallenge:
      '"Strict Radio Discipline": Mute Discord completely and use ONLY the in-game walkie-talkie, ending every single sentence with "Over" — then swap Explorer/Librarian roles to see who is the worse describer.',
    estimatedSession: '60–90 min',
    energyPower: 25,
  },
  {
    id: 'steam-one-armed-cook',
    title: 'One-Armed Cook',
    steamUrl: 'https://store.steampowered.com/app/1977530/Onearmed_cook/',
    ratingSummary: 'Very Positive (~91% of 31,900+ reviews)',
    priceNote: 'Free to Play base ($0, optional paid DLC maps)',
    playMode: 'online-coop',
    playModeLabel: 'Native Online Co-op (2–4P)',
    chaosRating: 5,
    vibeTags: ['Ragdoll Physics', 'Rat Thieves', 'Slapstick'],
    whyWeird:
      'Every restaurant co-op game tests couples, so One-Armed Cook deletes an arm and gives every burger patty chaotic ragdoll physics. Trying to grill and plate one-handed while kitchen fires erupt and thieving rats sprint through stealing ingredients turns dinner service into pure slapstick fever-dream comedy.',
    dateChallenge:
      '"Head Chef & Rat Security": One partner runs grill/assembly exclusively while the other handles prep, plating, and rat patrol — if a rat steals food or a patty hits the floor, scream "FIVE SECOND RULE" and serve it anyway.',
    estimatedSession: '45–60 min',
    energyPower: 20,
  },
  {
    id: 'steam-muck',
    title: 'Muck',
    steamUrl: 'https://store.steampowered.com/app/1625450/Muck/',
    ratingSummary: 'Very Positive (~93% of 172,000+ reviews)',
    priceNote: 'Free to Play ($0, zero paywall)',
    playMode: 'online-coop',
    playModeLabel: 'Native Online Co-op',
    chaosRating: 5,
    vibeTags: ['Cursed Survival', 'Boss Chaos', 'Zero Tutorial'],
    whyWeird:
      'Built by YouTuber Dani on a literal dare, Muck drops you onto a bizarrely colorful procedurally generated island with zero tutorial. By day you furiously punch trees and stack absurd totems; by night goofy-yet-terrifying giant monsters and chunky elemental bosses ambush your boat repair.',
    dateChallenge:
      '"All Shrines Must Be Touched": Whenever either partner spots a suspicious combat shrine on the map, you MUST activate it immediately regardless of gear — whoever survives the resulting boss ambush longest wins.',
    estimatedSession: '45–75 min',
    energyPower: 25,
  },
  {
    id: 'steam-ena-dream-bbq',
    title: 'ENA: Dream BBQ',
    steamUrl: 'https://store.steampowered.com/app/2134320/ENA_Dream_BBQ/',
    ratingSummary: 'Overwhelmingly Positive (~98.4% of 37,000+ reviews)',
    priceNote: 'Free to Play (Chapter 1 100% free)',
    playMode: 'screenshare-copilot',
    playModeLabel: 'Live Screenshare Co-Pilot',
    chaosRating: 5,
    vibeTags: ['Mixed-Media', 'Fever Dream', 'Cult Icon'],
    whyWeird:
      'Created by Joel G, ENA: Dream BBQ is arguably the wildest free release on Steam. Alongside frog-suited Froggy, you wander impossible 3D/2D mixed-media worlds hunting "The Boss" and running absurd errands for NPCs who switch languages, art styles, and emotional realities mid-sentence.',
    dateChallenge:
      '"Split-Brain Voice Acting": Partner A dictates every dialogue choice when ENA’s sharp salesperson persona speaks, and Partner B makes every choice when her anxious dramatic side takes over.',
    estimatedSession: '60–90 min',
    energyPower: 25,
  },
  {
    id: 'steam-the-looker',
    title: 'The Looker',
    steamUrl: 'https://store.steampowered.com/app/1985690/The_Looker/',
    ratingSummary: 'Overwhelmingly Positive (~97% of 16,000+ reviews)',
    priceNote: 'Free to Play ($0, zero paywall)',
    playMode: 'screenshare-copilot',
    playModeLabel: 'Live Screenshare Co-Pilot',
    chaosRating: 4,
    vibeTags: ['Satire Puzzle', 'Anti-Logic', 'Plot Twists'],
    whyWeird:
      'A lovingly unhinged, feature-length parody of pretentious puzzle classic The Witness. You explore a serene puzzle island covered in glowing mazes — except solutions shatter normal video game logic, perspective gags roast your brain, and pretentious audio logs spiral into pure comedy.',
    dateChallenge:
      '"Backseat Draw-Along": The driver is forbidden from drawing any puzzle line unless the Co-Pilot verbally traces the exact path ("up, squiggle, wait go back left!") and both listen to every single audio log.',
    estimatedSession: '60–90 min',
    energyPower: 20,
  },
  {
    id: 'steam-pineapple-on-pizza',
    title: 'Pineapple on pizza',
    steamUrl: 'https://store.steampowered.com/app/2263010/Pineapple_on_pizza/',
    ratingSummary: 'Overwhelmingly Positive (~95–97% of 25,000+ reviews)',
    priceNote: 'Free to Play ($0, zero paywall)',
    playMode: 'screenshare-copilot',
    playModeLabel: 'Live Screenshare Co-Pilot',
    chaosRating: 5,
    vibeTags: ['15-Min Opener', 'Shock Comedy', 'Zero Spoilers'],
    whyWeird:
      'You arrive on a sunny tropical island filled with bizarrely cheerful low-poly villagers dancing nonstop to infectious music. Everything feels suspiciously joyful — until a darkly hilarious musical catastrophe centered around the titular pineapple transforms the entire island.',
    dateChallenge:
      '"Zero-Spoiler Blind Initiation": Whoever hasn’t seen it shares screen completely blind without reading reviews, while the other watches cam and times how long until they shout "WAIT WHAT?!".',
    estimatedSession: '10–15 min',
    energyPower: 15,
  },
  {
    id: 'steam-how-fish-is-made',
    title: 'How Fish Is Made',
    steamUrl: 'https://store.steampowered.com/app/1854430/How_Fish_Is_Made/',
    ratingSummary: 'Overwhelmingly Positive (~95% of 5,790+ reviews)',
    priceNote: 'Free to Play ($0 + free Katamari DLC)',
    playMode: 'screenshare-copilot',
    playModeLabel: 'Live Screenshare Co-Pilot',
    chaosRating: 5,
    vibeTags: ['Sardine Horror-Comedy', 'Wrong Organ', 'Katamari DLC'],
    whyWeird:
      'From the Mouthwashing devs (Wrong Organ), you play a wet sardine flopping through a nightmarish industrial machine while fellow fish ask existential questions ("UP or DOWN?"). Features a singing parasitic worm musical number AND a free grotesque Katamari-style DLC.',
    dateChallenge:
      '"The UP vs. DOWN Debate Club": Whenever a fish asks if you’re going UP or DOWN, take 10 seconds to argue philosophy and reach consensus — then boot the free Katamari DLC right afterward as dessert.',
    estimatedSession: '25–35 min',
    energyPower: 20,
  },
];
