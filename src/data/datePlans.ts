import type { DatePlanMission } from '../types';

export const DATE_PLAN_MISSIONS: DatePlanMission[] = [
  {
    id: 'mk-1-street-view-heist',
    code: 'MK-I',
    phase: 'PHASE 01 // GLOBAL RECON',
    title: 'Blind-Drop Street View Extraction Heist',
    tagline:
      'Keep Talking and Nobody Explodes meets real-world random teleportation across Earth.',
    duration: '45–60 min',
    energyPower: 20,
    antiClicheNote:
      'Replaces passive video-call small talk with frantic asymmetric live navigation.',
    p1Role:
      'Navigator (No Screen View) — deduces the country via road geometry, phone codes, and alphabet clues.',
    p2Role:
      'Sahil (Explorer) — screenshares MapCrunch blind with minimap hidden and narrates pure sensory street clues.',
    steps: [
      'Open 1-way screenshare so Navigator cannot peek at Explorer’s MapCrunch minimap, and start a 12-minute Extraction Countdown.',
      'Explorer hits "Go" on MapCrunch to drop blind onto a random road anywhere on Earth and describes road markings, alphabet signs, clouds, and roadside goats.',
      'Navigator commands Explorer down turns ("Turn left past the rusty tractor, zoom on that bakery area code") using Geotastic or deduction.',
      'Locate a transit hub (bus stop, harbor, train station, or landmark) AND lock the exact country/region before the 12-minute window closes, then swap roles.',
    ],
    jarvisPrompt:
      'J.A.R.V.I.S., blind-drop Sahil into an unknown hemisphere. Twelve minutes on the clock — extract before fuel runs dry.',
    tools: [
      { label: 'MapCrunch', url: 'https://www.mapcrunch.com/' },
      { label: 'Geotastic', url: 'https://geotastic.net/' },
    ],
  },
  {
    id: 'mk-2-wiki-surrealism',
    code: 'MK-II',
    phase: 'PHASE 02 // ARCHIVE CURATION',
    title: 'Wiki-Surrealism & Public Domain Exhibition Heist',
    tagline:
      'Banned-shortcut Wikipedia racing followed by a deadpan Victorian weird-art museum tour.',
    duration: '45 min',
    energyPower: 15,
    antiClicheNote:
      'Turns internet rabbit-holing into a bespoke comedic art exhibition about Sahil.',
    p1Role:
      'Speed-Link Rival & Curator A — races to absurd concepts and curates 2 historical oddities.',
    p2Role:
      'Sahil (Curator B) — races without shortcut hubs and delivers deadpan museum docent voiceover.',
    steps: [
      'Pick an absurd target concept ("Cheese Rolling", "Tony Stark", or "19th-Century Automaton") in The Wiki Game / Wikipedia Speedruns.',
      'Race from random starting articles using internal links ONLY — while United States, Philosophy, and World War II pages are strictly banned.',
      'Switch to The Public Domain Review for 10 silent minutes hunting Victorian spirit photography, medieval sea monsters, and alchemical diagrams.',
      'Assemble a 4-piece exhibition titled "The True Origin of Sahil’s Heart" and deliver a deadpan museum audio-guide tour over screenshare.',
    ],
    jarvisPrompt:
      'Exhibition opening in Sector 02: historical forensic evidence proving Sahil’s heart was forged in a 16th-century woodcut.',
    tools: [
      { label: 'The Wiki Game', url: 'https://www.thewikigame.com/' },
      { label: 'Wikipedia Speedruns', url: 'https://wikispeedruns.com/' },
      { label: 'Public Domain Review', url: 'https://publicdomainreview.org/' },
    ],
  },
  {
    id: 'mk-3-planetary-eavesdrop',
    code: 'MK-III',
    phase: 'PHASE 01 // GLOBAL RECON',
    title: 'Planetary Eavesdrop & Conspiracy Flight Ops',
    tagline:
      'Synchronize live 3D global midnight radio, rainy harbor webcams, and live cargo radar.',
    duration: '45–60 min',
    energyPower: 20,
    antiClicheNote:
      'Replaces generic Netflix background noise with a clandestine live-planet spy stakeout.',
    p1Role:
      'Signals Officer — spins Radio Garden eyes-closed onto a midnight small town and pairs a live EarthCam.',
    p2Role:
      'Sahil (Radar Ops) — locks onto an active cargo vessel on MarineTraffic or red-eye flight on Flightradar24.',
    steps: [
      'Mute standard Spotify playlists and tile Radio Garden + EarthCam + Flightradar24 / MarineTraffic across a shared screen.',
      'Drop blindly onto Radio Garden in a post-midnight town (rural Romania, northern Hokkaido, Patagonia) to lock in a surreal local broadcast.',
      'Open an EarthCam feed near that timezone (rainy harbor, neon crossroads, lonely ski lodge) so the live radio scores the scene.',
      'Click one real moving ship or plane overhead and spend 15 minutes co-authoring a 3-act heist log of what it is secretly smuggling.',
    ],
    jarvisPrompt:
      'Satellite lock acquired over the North Sea. Intercepted local synth-polka frequency — Sahil, track cargo vessel #442 before it docks.',
    tools: [
      { label: 'Radio Garden', url: 'https://radio.garden/' },
      { label: 'EarthCam', url: 'https://www.earthcam.com/' },
      { label: 'Flightradar24', url: 'https://www.flightradar24.com/' },
      { label: 'MarineTraffic', url: 'https://www.marinetraffic.com/' },
    ],
  },
  {
    id: 'mk-4-surplus-vault',
    code: 'MK-IV',
    phase: 'PHASE 02 // ARCHIVE CURATION',
    title: 'Surplus Vault Auction & Cursed Thrift Showdown',
    tagline:
      'Forage real government municipal auctions & unfiltered thrift oddities to outfit a Stark bunker.',
    duration: '45–60 min',
    energyPower: 20,
    antiClicheNote:
      'Replaces boring online window-shopping with unhinged municipal pallet bidding.',
    p1Role:
      'Lead Quartermaster — drafts a 3-item bunker kit under $5,000 Monopoly Stark R&D budget.',
    p2Role:
      'Sahil (Chief Salvager) — defends his cursed thrift artifact pick over dramatic screenshare.',
    steps: [
      'Open GovDeals (real municipal surplus auctions) and ShopGoodwill side-by-side with a fictional $5,000 budget (or real $15 mail-drop mode).',
      'Take 15 silent minutes foraging for: (a) 1 ridiculous municipal lot (e.g. an airport tug or 400 library chairs), (b) 1 inexplicable vintage ShopGoodwill curiosity, and (c) 1 item secretly representing your partner.',
      'Present both bunker hauls back-to-back with dead-serious survival defense pitches.',
      'Optional Real-World Drop: quietly buy and ship the cheapest cursed <$15 find to your partner labeled "STARK R&D SUPPLY DROP".',
    ],
    jarvisPrompt:
      'Priority procurement alert: 400 decommissioned library chairs and one haunted brass owl require immediate Stark clearance.',
    tools: [
      { label: 'GovDeals', url: 'https://www.govdeals.com/' },
      { label: 'ShopGoodwill', url: 'https://shopgoodwill.com/' },
    ],
  },
  {
    id: 'mk-5-blind-shark-tank',
    code: 'MK-V',
    phase: 'PHASE 03 // LIVE PERFORMANCE',
    title: 'Stark Shark-Tank: Blind Swap Slide Deck Trial',
    tagline:
      'Secretly build a 5-slide presentation FOR your partner — then force them to present it cold.',
    duration: '50–60 min',
    energyPower: 20,
    antiClicheNote:
      'Supercharges PowerPoint night — zero rehearsed slides, 100% live-wire comedic panic.',
    p1Role:
      'Deck Saboteur A — builds 5 chaotic slides for Sahil to pitch cold without ever seeing them.',
    p2Role:
      'Sahil (Blind Presenter) — delivers unseen slides with unshakeable TED-Talk confidence.',
    steps: [
      'Open two private 5-slide decks and set a strict 12-minute secret build timer with zero peeking.',
      'Load your partner’s deck with bizarre prompts ("Why Sahil Runs an Underground Cheese Syndicate", "Evidence My Partner Was Born in 1842") plus cursed Neal.fun screenshots.',
      'Swap screenshare control: deliver each other’s unseen deck live without pausing or saying "wait what is this?".',
      'Score each pitch out of 100 Stark Board Approval points (penalty for saying "um" more than 3 times).',
    ],
    jarvisPrompt:
      'Sahil, your board pitch begins in three seconds. You have not seen Slide 2. Do not blink.',
    tools: [{ label: 'Neal.fun', url: 'https://neal.fun/' }],
  },
  {
    id: 'mk-6-vhs-time-machine',
    code: 'MK-VI',
    phase: 'PHASE 02 // ARCHIVE CURATION',
    title: 'VHS Time-Machine & Extinct Sound Seance',
    tagline:
      'Zero-algorithm digital archaeology through zero-view home videos, 90s TV, and lost tech chimes.',
    duration: '45–60 min',
    energyPower: 15,
    antiClicheNote:
      'Beats rewatching sitcoms with pure human memory portals and shared rain-window atmosphere.',
    p1Role:
      'Archivist — hosts the shared CRT audio stream and tests blind extinct-sound recognition.',
    p2Role:
      'Sahil (Memory Narrator) — improvises fake childhood lore over unlisted <50-view clips.',
    steps: [
      'Act 1: Open Museum of Endangered Sounds and play blind trivia — fastest to recognize 1998 dial-up handshakes, VHS eject clunks, or flip-phone chimes wins.',
      'Act 2: Jump to Astronaut.io (random zero-view unlisted videos) and Internet Archive VHS Vault; narrate strangers’ 1994 clips as shared childhood memories.',
      'Act 3: Wind down with Window Swap open in the corner (rain in Lisbon or Tokyo) while adopting one bizarre My90sTV commercial slogan as your couple motto.',
    ],
    jarvisPrompt:
      'Decrypting archival tape from 1997. Warning: sudden exposure to dial-up handshake nostalgia detected.',
    tools: [
      { label: 'My90sTV', url: 'https://www.my90stv.com/' },
      { label: 'Astronaut.io', url: 'https://astronaut.io/' },
      { label: 'VHS Vault', url: 'https://archive.org/details/vhsvault' },
      {
        label: 'Extinct Sounds',
        url: 'http://www.museumofendangeredsounds.com/',
      },
      { label: 'Window Swap', url: 'https://www.window-swap.com/' },
    ],
  },
  {
    id: 'mk-7-telemetry-truth-dare',
    code: 'MK-VII',
    phase: 'PHASE 03 // LIVE PERFORMANCE',
    title: 'J.A.R.V.I.S. Telemetry Truth-or-Dare Protocol',
    tagline:
      '6,000+ obscure music micro-genres decide high-stakes digital dares and hyper-specific truths.',
    duration: '40–60 min',
    energyPower: 20,
    antiClicheNote:
      'Replaces stiff "36 questions" prompts with live browser roulette stakes and genuine heart.',
    p1Role:
      'Telemetry Judge — spins Every Noise at Once and triggers 45-second compliance countdowns.',
    p2Role:
      'Sahil (Test Subject) — guesses bizarre micro-genres or accepts live phone/tab dares & deep truths.',
    steps: [
      'Both receive 3 total Skip Tokens for the night — everything else requires compliance within 45 seconds.',
      'Spin blindly across Every Noise at Once (e.g., "deep turkish trap", "vapor twitch", "medieval folk"); miss the vibe in 10s and execute a live dare (read 5th oldest Notes entry, show weirdest open tab).',
      'Alternate with hyper-specific Heart Core Truths ("What tiny thing did I do recently that accidentally made your whole week?").',
      'Each completed round charges +15% toward the Arc Reactor Core — hit 100% before burning all 3 Skip Tokens.',
    ],
    jarvisPrompt:
      'Audio roulette locked on "vapor twitch". Ten seconds to identify the vibe or surrender your fifth oldest Notes entry, Sahil.',
    tools: [
      { label: 'Every Noise at Once', url: 'https://everynoise.com/' },
    ],
  },
  {
    id: 'mk-8-strudel-city-duet',
    code: 'MK-VIII',
    phase: 'PHASE 03 // LIVE PERFORMANCE',
    title: 'Algorithmic Duet in Strudel + City Guesser Sprint',
    tagline:
      'One partner live-codes custom synth beats in-browser while the other sleuths real global walking tours.',
    duration: '45–60 min',
    energyPower: 20,
    antiClicheNote:
      'Zero musical experience needed — pairs tactile sound-making with spatial real-world detective work.',
    p1Role:
      'Live DJ (Strudel.cc) — layers drum/bass loops that accelerate BPM as the guessing timer winds down.',
    p2Role:
      'Sahil (Street Detective) — scans City Guesser first-person street footage for accents, plates, and crosswalk beeps.',
    steps: [
      'Partner A shares browser audio on Strudel.cc and kicks off a minimal beat (`s("bd sd [bd bd] sd")`).',
      'Partner B shares City Guesser first-person walking video; Partner A dynamically escalates synth tension (`cpm`) as clues unfold.',
      'Swap DJ and Street Detective seats across Rounds 3 & 4.',
      'Close by collaboratively editing one unhinged two-person Strudel groove — aim for 3 consecutive country guesses.',
    ],
    jarvisPrompt:
      'Tempo increasing to 135 CPM. Street detective has 40 seconds to isolate the license plate before drop.',
    tools: [
      { label: 'Strudel.cc', url: 'https://strudel.cc/' },
      { label: 'City Guesser', url: 'https://virtualvacation.us/guess' },
    ],
  },
  {
    id: 'mk-9-mark-i-tycoon-night',
    code: 'MK-IX',
    phase: 'PHASE 04 // CO-OP EMPIRE ARC',
    title: 'The Mark-I Workshop Night (2P Roblox Tycoon + AI Foley)',
    tagline:
      'Pair the #1 2-Player Roblox Tycoon with strict Stark role division and custom AI victory drops.',
    duration: '2–2.5 hr session',
    energyPower: 25,
    antiClicheNote:
      'Turns casual Roblox grinding into a full Stark Industries roleplay with live synth victory cues.',
    p1Role:
      'Stark CFO — owns cash drops, dropper conveyor upgrades, and base defense automation.',
    p2Role:
      'Sahil (Chaotic Field Architect) — owns upstairs expansion, rival raids, and secret weapon unlocks.',
    steps: [
      'Boot the #1 Curated 2-Player Roblox Tycoon in a shared server with Strudel.cc or Tone.js open on a second window.',
      'Enforce strict wing sovereignty: neither partner may buy upgrades in the other’s wing without formal voice authorization.',
      'Pause 10 seconds at every major weapon/Rebirth milestone to fire a custom AI or Strudel Stark victory fanfare.',
      'If raided, declare "HOUSE PARTY PROTOCOL" — halt all aesthetics and dump 100% cash into defensive gadgets until cleared.',
    ],
    jarvisPrompt:
      'House Party Protocol engaged! All budget diverted from upstairs decor to dual perimeter laser turrets.',
    tools: [
      { label: 'Strudel.cc', url: 'https://strudel.cc/' },
      { label: 'Tone.js', url: 'https://github.com/Tonejs/Tone.js' },
      { label: 'AudioCraft', url: 'https://github.com/facebookresearch/audiocraft' },
    ],
  },
  {
    id: 'mk-10-neural-copilot-overdrive',
    code: 'MK-X',
    phase: 'PHASE 04+05 // ULTIMATE HYBRID ARC',
    title: 'Neural Co-Pilot Overdrive (Weird Free Steam + AI Chaos DM)',
    tagline:
      'Build a custom inside-joke AI narrator on Night 1, then unleash it on a cursed free Steam game.',
    duration: '2–3 hr Mega-Date',
    energyPower: 30,
    antiClicheNote:
      'Literally no other couple on Earth has an AI co-pilot roasting their weird Steam run in real time.',
    p1Role:
      'Mouse Operator (Locked Out of Decisions) — moves WASD only; physically banned from choosing doors.',
    p2Role:
      'Sahil (Co-Pilot + Chaos Logger) — argues strategy with the custom AI narrator and logs disasters.',
    steps: [
      'Hour 1 (or Night 1): Spin up MK-IX J.A.R.V.I.S. Voice Co-Pilot or MK-XI Relationship Chaos DM using Ollama + Pydantic AI.',
      'Hour 2 (or Night 2): Boot a weird Free Steam Game from Sector 02 (Co-op or Screenshare Co-Pilot mode).',
      'Feed 1-sentence disaster updates to your AI co-pilot after every surreal event so it speaks live Stark roasts and updates your JSON inventory.',
      'Export the final Chaos DM JSON incident report as a permanent "Stark Field Incident Log" after surviving 5 disasters.',
    ],
    jarvisPrompt:
      'Neural Co-Pilot online. Mouse operator has lost strategic privileges — Sahil and J.A.R.V.I.S. now control the cursed hallway.',
    tools: [
      { label: 'Ollama', url: 'https://github.com/ollama/ollama' },
      { label: 'Pydantic AI', url: 'https://github.com/pydantic/pydantic-ai' },
      { label: 'SillyTavern', url: 'https://github.com/SillyTavern/SillyTavern' },
    ],
  },
];
