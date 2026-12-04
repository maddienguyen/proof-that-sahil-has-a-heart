import type { DatePlanMission } from '../types';

export const DATE_PLAN_MISSIONS: DatePlanMission[] = [
  {
    id: 'mk-1-street-view-heist',
    code: 'MK-I',
    phase: 'PHASE 01 // GLOBAL RECON',
    title: 'Blind Street View Extraction',
    hook: 'One partner drops into a mystery Street View spot on Earth while the other guides them to safety using voice clues alone.',
    duration: '45 min',
    energyPower: 20,
    steps: [
      'Explorer opens MapCrunch, hits Go with the minimap hidden, and shares only the road view without zooming out.',
      'Navigator asks for details ("What language is on that sign? Which side do cars drive on?") and calls every turn.',
      'Find a bus stop, train station, or harbor and name the exact country before a 12-minute timer runs out, then swap.',
    ],
    winCondition:
      'Escape 2 mystery countries in a row; loser buys the winner a drink or snack inspired by that country.',
    tools: [
      { label: 'MapCrunch', url: 'https://www.mapcrunch.com/' },
      { label: 'Geotastic', url: 'https://geotastic.net/' },
    ],
  },
  {
    id: 'mk-2-wiki-surrealism',
    code: 'MK-II',
    phase: 'PHASE 02 // WEIRD INTERNET DIGS',
    title: 'Wiki-Race & Weird Art Museum',
    hook: 'Speedrun weird Wikipedia rabbit holes, then curate an absurd vintage art show explaining the lore of the two of you.',
    duration: '45 min',
    energyPower: 15,
    steps: [
      'Race from a random Wikipedia page to a silly target (like Cheese Rolling or Tony Stark) without clicking United States, Philosophy, or World War II.',
      'Open The Public Domain Review and spend 10 quiet minutes grabbing four bizarre old drawings, ghost photos, or medical charts.',
      'Share screens and give a deadpan museum audio-guide tour explaining "The True History of Sahil’s Heart" through your four picks.',
    ],
    winCondition:
      'Crown the funniest museum tour and save the weirdest artwork into a shared folder.',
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
    title: 'Planetary Eavesdrop & Spy Flight',
    hook: 'Mix live local radio from across the world, a rainy street camera, and a real moving ship or plane into an instant improvised thriller.',
    duration: '45 min',
    energyPower: 20,
    steps: [
      'Spin the 3D globe on Radio Garden eyes-closed and click a random small town after midnight to catch their wildest local station.',
      'Pull up an EarthCam stream in that timezone so the street view matches your mystery radio soundtrack.',
      'Click one real cargo ship on MarineTraffic or red-eye flight on Flightradar24 and invent a 15-minute spy plot about its secret cargo.',
    ],
    winCondition:
      'Finish a ridiculous 3-act heist story before your chosen plane lands or ship reaches port.',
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
    phase: 'PHASE 02 // WEIRD INTERNET DIGS',
    title: 'Cursed Surplus & Thrift Auction',
    hook: 'Raid real government surplus auctions and unhinged thrift listings to furnish your future Stark supervillain bunker.',
    duration: '45 min',
    energyPower: 20,
    steps: [
      'Set a fake $5,000 Stark budget (or a real $15 limit if you want to mail each other something weird!) and start a 15-minute timer.',
      'Find 3 live items: 1 weird lot on GovDeals (like 400 library chairs), 1 cursed ShopGoodwill oddity, and 1 item that screams your partner.',
      'Pitch your 3-item bunker kit over screenshare and debate whose haul survives the apocalypse better.',
    ],
    winCondition:
      'Vote on the single weirdest item (real-life mode: secretly order and mail a <$15 thrift find with a "STARK SUPPLY DROP" note).',
    tools: [
      { label: 'GovDeals', url: 'https://www.govdeals.com/' },
      { label: 'ShopGoodwill', url: 'https://shopgoodwill.com/' },
    ],
  },
  {
    id: 'mk-5-blind-shark-tank',
    code: 'MK-V',
    phase: 'PHASE 03 // LIVE CHAOS',
    title: 'Blind-Swap Shark Tank Slides',
    hook: 'Flip normal PowerPoint Night upside down by building a 5-slide deck for your partner to present completely blind on the spot.',
    duration: '50 min',
    energyPower: 20,
    steps: [
      'Open two secret 5-slide decks and take 12 minutes to build your partner’s deck with zero peeking.',
      'Pick an absurd theme ("Proof Sahil Runs an Underground Cheese Cartel") packed with fake charts and weird Neal.fun screenshots.',
      'Swap screenshares — each partner must pitch their unseen slides with confident TED-Talk energy without pausing or asking "wait, what?"',
    ],
    winCondition:
      'Present all 5 surprise slides cleanly without breaking character or saying "um" more than three times.',
    tools: [{ label: 'Neal.fun', url: 'https://neal.fun/' }],
  },
  {
    id: 'mk-6-vhs-time-machine',
    code: 'MK-VI',
    phase: 'PHASE 02 // WEIRD INTERNET DIGS',
    title: 'VHS Time-Machine & Extinct Sounds',
    hook: 'Trade streaming algorithms for zero-view home videos, 1990s cable commercials, and long-lost dial-up tech chimes.',
    duration: '45 min',
    energyPower: 15,
    steps: [
      'Blind-quiz each other on Museum of Endangered Sounds to guess forgotten dial-up modems, flip phones, and cassette clicks fastest.',
      'Surf random zero-view clips on Astronaut.io or weird tapes in Internet Archive VHS Vault and narrate them as fake shared memories.',
      'Wind down watching rain outside a stranger’s window on Window Swap while picking a cheesy My90sTV slogan to quote all week.',
    ],
    winCondition:
      'Uncover at least one surreal clip with under 50 views and adopt a cheesy retro slogan as your weekly catchphrase.',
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
    phase: 'PHASE 03 // LIVE CHAOS',
    title: 'J.A.R.V.I.S. Genre Roulette Truth-or-Dare',
    hook: 'Spin a giant map of 6,000+ bizarre music micro-genres where every wrong guess triggers a fast digital dare or sharp truth question.',
    duration: '45 min',
    energyPower: 20,
    steps: [
      'Give yourselves 3 Skip Tokens total, then click blindly on Every Noise at Once to sample an obscure genre (vapor twitch, medieval folk).',
      'Your partner gets 10 seconds to guess the vibe — miss and they do a 45-second dare (read 5th oldest Note or show weirdest open tab).',
      'Alternate dares with sharp truths ("What tiny thing did I do recently that unexpectedly made your whole week?") to charge the Core.',
    ],
    winCondition:
      'Complete 6 combined truths and dares to hit 100% Arc Reactor charge without burning all 3 Skip Tokens.',
    tools: [
      { label: 'Every Noise at Once', url: 'https://everynoise.com/' },
    ],
  },
  {
    id: 'mk-8-strudel-city-duet',
    code: 'MK-VIII',
    phase: 'PHASE 03 // LIVE CHAOS',
    title: 'Live-Coded Beat + Walking Tour Detective',
    hook: 'One partner acts as a live browser DJ making chaotic beats while the other plays street detective on real global walking tours.',
    duration: '45 min',
    energyPower: 20,
    steps: [
      'Partner A opens Strudel.cc and runs a simple drum pattern (`s("bd sd [bd bd] sd")`), speeding up the tempo as clues heat up.',
      'Partner B watches a mystery walking video on City Guesser listening for street accents, signs, and crosswalk beeps while Partner A scores the tension.',
      'Swap DJ and Detective roles every round, then co-edit one wild synth loop together at the end.',
    ],
    winCondition:
      'Nail 3 consecutive City Guesser countries while keeping a live Strudel groove running underneath.',
    tools: [
      { label: 'Strudel.cc', url: 'https://strudel.cc/' },
      { label: 'City Guesser', url: 'https://virtualvacation.us/guess' },
    ],
  },
  {
    id: 'mk-9-mark-i-tycoon-night',
    code: 'MK-IX',
    phase: 'PHASE 04 // CO-OP EMPIRE',
    title: 'Mark-I Co-Op Empire Night (2P Tycoon + Synths)',
    hook: 'Turn a classic 2-Player Roblox Tycoon into a strict Stark Industries workshop challenge with custom synth fanfares for every big upgrade.',
    duration: '2 hr session',
    energyPower: 25,
    steps: [
      'Lock in split roles: Player 1 = Stark CFO (cash droppers and base shields) and Player 2 = Field Architect (upper floors, raids, gadgets).',
      'Whenever either partner unlocks a major suit upgrade or Rebirth, pause 10 seconds to fire off a ridiculous victory beat in Strudel.cc.',
      'Whenever an enemy invades, yell "HOUSE PARTY PROTOCOL!" — halt vanity builds and funnel every coin into traps and turrets.',
    ],
    winCondition:
      'Hit 1 joint Rebirth (or max out your dual mega-base) without triggering a CFO budget war.',
    tools: [
      { label: 'Strudel.cc', url: 'https://strudel.cc/' },
      { label: 'Tone.js', url: 'https://github.com/Tonejs/Tone.js' },
      { label: 'AudioCraft', url: 'https://github.com/facebookresearch/audiocraft' },
    ],
  },
  {
    id: 'mk-10-ai-heckler-overdrive',
    code: 'MK-X',
    phase: 'PHASE 04+05 // HYBRID ARC',
    title: 'AI Heckler Overdrive (Weird Free Steam + Voice Bot)',
    hook: 'Spend an hour building a cheeky AI voice sidekick, then take it into a bizarre free Steam game so it heckles every terrible move live.',
    duration: '2–3 hr mega-date',
    energyPower: 30,
    steps: [
      'Complete a quick sprint of MK-IX Voice Butler or MK-XI Chaos DM preloaded with your favorite jokes and nicknames.',
      'Launch a weird free Steam game from Sector 02 (co-op or screenshare backseat mode, where the mouse holder obeys the co-pilot and AI!).',
      'Tell your AI narrator every disaster or weird plot twist so it roasts you live and saves the chaos into your duo incident log.',
    ],
    winCondition:
      'Finish a full game chapter with at least 5 real gameplay disasters logged into permanent duo lore.',
    tools: [
      { label: 'Ollama', url: 'https://github.com/ollama/ollama' },
      { label: 'Pydantic AI', url: 'https://github.com/pydantic/pydantic-ai' },
      { label: 'SillyTavern', url: 'https://github.com/SillyTavern/SillyTavern' },
    ],
  },
];
