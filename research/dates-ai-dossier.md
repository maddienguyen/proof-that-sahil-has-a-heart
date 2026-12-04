# PROOF SAHIL HAS A HEART — Plain-English AI Sprints & Anti-Cliché Date Blueprints

> **Mission Brief:** Built for a long-distance duo who already survived Teleparty watch-alongs, Stardew/Overcooked/It Takes Two, Paint & Sip, online board games, and Zoom cooking. Zero clichés, zero dense tech jargon—just weird Stark-themed adventures and fun 2-person AI mini-builds you can actually start in 5 minutes.

---

## PART 1: SUPER NICHE AI PROJECTS TO BUILD TOGETHER (7 Plain-English Sprints)

No boring chatbots or generic study tools. Pick one sprint, split the two jobs, and build something funny or unhinged together in one evening.

### 1. `J.A.R.V.I.S. // MK-IX`: Inside-Joke Voice Butler
- **Build Time:** `2–3 hr sprint`
- **What You Build & Play Together:** Record three quick 10-second voice notes of yourselves and turn them into a sarcastic Stark AI butler who knows all your inside jokes. Hit a button during Discord calls to make it roast Sahil, trigger fake suit emergency alerts, or announce dramatic entrances in your own voices.
- **Simple Tools & Links:** [Chatterbox TTS](https://github.com/resemble-ai/chatterbox) ([Hugging Face](https://huggingface.co/ResembleAI/chatterbox)) or [Kokoro-82M](https://github.com/hexgrad/kokoro) ([Hugging Face](https://huggingface.co/hexgrad/Kokoro-82M)) · [Ollama](https://github.com/ollama/ollama) · [Gradio](https://github.com/gradio-app/gradio) + [FastRTC](https://github.com/gradio-app/fastrtc)
- **Sahil's Job:** Record three goofy voice clips (deadpan butler, dramatic whisper, panicked engineer) and connect the local AI text brain with Ollama.
- **Your Job:** Write the secret list of inside jokes and banned clichés, then set up the one-click Gradio soundboard buttons for your call.
- **Fun Twist:** Hook up [whisper.cpp](https://github.com/ggml-org/whisper.cpp) so the AI eavesdrops and interrupts uninvited whenever someone says *"I'm fine"* or *"just one more round."*

---

### 2. `HEART-TELEMETRY // MK-X`: "Is Sahil Awake?" Glowing Mood Ring
- **Build Time:** `2–3 hr sprint`
- **What You Build & Play Together:** Build a glowing pixel Arc Reactor on your screen that listens to your call and watches your webcam in real time. When Sahil laughs or gets hype, the core spins electric cyan; if he starts zoning out or getting sleepy, it flashes warning red like a suit malfunction.
- **Simple Tools & Links:** [MediaPipe](https://github.com/google-ai-edge/mediapipe) · [SpeechBrain](https://github.com/speechbrain/speechbrain) ([Emotion Checkpoint](https://huggingface.co/speechbrain/emotion-recognition-wav2vec2-IEMOCAP)) · [Hydra Synth](https://github.com/hydra-synth/hydra) · [Meyda](https://github.com/meyda/meyda) · [glslCanvas](https://github.com/patriciogonzalezvivo/glslCanvas)
- **Sahil's Job:** Connect the browser mic and webcam trackers so they quietly spot voice volume, smiles, and slow blinks.
- **Your Job:** Customize the glowing Arc Reactor colors and pulse animations in Hydra so they react live to Sahil's voice and mood.
- **Fun Twist:** Add a 20-second quiet-room alarm that strobes the screen red until Sahil raises both eyebrows at the camera to prove he's still awake.

---

### 3. `STARK-LORE // MK-XI`: Inside-Joke Chaos Dungeon Master
- **Build Time:** `2 hr sprint`
- **What You Build & Play Together:** Make a chaotic AI storyteller that runs a custom choose-your-own-adventure filled with your real memories, pets, weird trips, and inside jokes. It keeps real track of your suit health, petty points, and silly backpack items (`Mystery Gas Station Snack`, `Arc Battery`) so your terrible choices stick.
- **Simple Tools & Links:** [SillyTavern](https://github.com/SillyTavern/SillyTavern) · [Ollama](https://github.com/ollama/ollama) · [Pydantic AI](https://github.com/pydantic/pydantic-ai) · Optional quick art via [FLUX.1 schnell](https://huggingface.co/black-forest-labs/FLUX.1-schnell) / [Diffusers](https://github.com/huggingface/diffusers) / [fal-js](https://github.com/fal-ai/fal-js)
- **Sahil's Job:** Set up the local AI brain and a simple scoreboard that tracks your suit health, points, and shared inventory items.
- **Your Job:** Fill out the SillyTavern "Duo Lorebook" turning your favorite inside jokes into magical relics and pets into dramatic sidekicks.
- **Fun Twist:** Let [FLUX.1 schnell](https://huggingface.co/black-forest-labs/FLUX.1-schnell) draw an instant cursed 16-bit trading card whenever one of you triggers a major disaster.

---

### 4. `DREAM-TELEPHONE // MK-XII`: AI Picture Telephone
- **Build Time:** `2–2.5 hr sprint`
- **What You Build & Play Together:** Play broken telephone using an AI picture maker instead of a sketchbook. You type a secret inside memory to spawn an image; Sahil sees *only* that picture—never your prompt—and steers the next picture using rough stick-figure doodles or mood words until it mutates beyond recognition.
- **Simple Tools & Links:** [ComfyUI](https://github.com/comfyanonymous/ComfyUI) ([Flux Guide](https://comfyanonymous.github.io/ComfyUI_examples/flux/)) or [StreamDiffusion](https://github.com/mit-han-lab/streamdiffusion) · [FLUX.1 schnell](https://huggingface.co/black-forest-labs/FLUX.1-schnell) + [huggingface.js](https://github.com/huggingface/huggingface.js) · [Google SigLIP](https://huggingface.co/google/siglip-base-patch16-384) via [Transformers](https://github.com/huggingface/transformers)
- **Sahil's Job:** Set up the turn-based drawing and image generator screen that hides every previous text clue.
- **Your Job:** Build the funny "Mind-Reader Score (0–100%)" reveal at the end that guesses how close the final picture stayed to your secret memory.
- **Fun Twist:** Train a mini custom photo filter in 20 minutes with [AI Toolkit](https://github.com/ostris/ai-toolkit) so *every* hallucinated scene sneaks one of your faces or an Arc Reactor into the background.

---

### 5. `SONIC-FORGE // MK-XIII`: AI Voice-Swap Karaoke Duet
- **Build Time:** `2.5–3 hr sprint`
- **What You Build & Play Together:** Pull the vocals cleanly out of a guilty-pleasure banger, swap the original singer with AI versions of *your own voices*, and remix the track together. You can also generate cozy or weird custom background audio—like rain on Tony Stark's workshop window—to loop during long calls.
- **Simple Tools & Links:** [Demucs](https://github.com/facebookresearch/demucs) ([Fork](https://github.com/adefossez/demucs)) · [RVC WebUI](https://github.com/RVC-Project/Retrieval-based-Voice-Conversion-WebUI) · [AudioCraft](https://github.com/facebookresearch/audiocraft) or [Stable Audio Open](https://huggingface.co/stabilityai/stable-audio-open-1.0) ([Tools](https://github.com/Stability-AI/stable-audio-tools)) · [Tone.js](https://github.com/Tonejs/Tone.js)
- **Sahil's Job:** Split your chosen songs into clean vocal and instrumental tracks with Demucs and create two custom ambient background loops.
- **Your Job:** Swap your voices onto the vocal tracks with RVC and mix the levels in a simple Tone.js browser deck for a live premiere.
- **Fun Twist:** Drop a dramatic fake spoken-word bridge right in the middle of the song using [Fish Speech](https://github.com/fishaudio/fish-speech) ([Hugging Face](https://huggingface.co/fishaudio/fish-speech-1)) with whispers and laughs.

---

### 6. `CONSTELLATION // MK-XIV`: 3D Memory Star-Map
- **Build Time:** `2.5–3 hr sprint`
- **What You Build & Play Together:** Gather 200+ goofy camera-roll photos, weird chat screenshots, and inside jokes, and let an AI sort them by vibe into a glowing 3D star-map you can fly through together. Similar memories group into clusters—like *"2 AM Brainrot"* or *"Chaotic Travel"*—that you name together.
- **Simple Tools & Links:** [OpenAI CLIP](https://github.com/openai/CLIP) ([Model](https://huggingface.co/openai/clip-vit-base-patch32)) · [Sentence-Transformers](https://github.com/huggingface/sentence-transformers) · [UMAP](https://github.com/lmcinnes/umap) · [Three.js](https://github.com/mrdoob/three.js) · [Transformers.js](https://github.com/huggingface/transformers.js) (refs: [clip-plot](https://github.com/fr1ll/clip-plot) & [Clustering-Umap-Embeddings](https://github.com/shiffman/Clustering-Umap-Embeddings))
- **Sahil's Job:** Run the quick starter script that groups your shared folder of photos and favorite text quotes into 3D star spots by theme.
- **Your Job:** Style the flyable Three.js galaxy with cyan reactor stars, hover photo pop-ups, and custom cluster names.
- **Fun Twist:** Add a search box right in the galaxy so typing *"cursed airport coffee"* shoots a glowing cyan beam to the matching memories.

---

### 7. `PUPPET-HUD // MK-XV`: Live Portrait Mask & Dramatic Captions
- **Build Time:** `2 hr sprint`
- **What You Build & Play Together:** Swap normal video call boxes for an animated Renaissance painting of Sahil, a pixel Iron Man helmet, or a grumpy cat that copies your exact blinks, tilts, and talking live. Meanwhile, automatic captions secretly rewrite your everyday chatter into overly dramatic Stark mission logs.
- **Simple Tools & Links:** [LivePortrait](https://github.com/KwaiVGI/LivePortrait) · [Transformers.js](https://github.com/huggingface/transformers.js) or [whisper.cpp](https://github.com/ggml-org/whisper.cpp) · [Gradio](https://github.com/gradio-app/gradio) + [FastRTC](https://github.com/gradio-app/fastrtc)
- **Sahil's Job:** Hook up your webcam to LivePortrait and load four ridiculous character portraits you can hot-swap mid-call.
- **Your Job:** Wire the live caption filter that turns mundane phrases like *"I'm hungry"* or *"miss you"* into *"CORE FUEL DEPLETED"* and *"SIGNAL DESYNC DETECTED."*
- **Fun Twist:** Try the **Identity Swap**: wear *each other's* animated portraits on video while using each other's cloned AI voices for 15 minutes straight.

---

## PART 2: THE HEART PROTOCOL — Simple, Zero-Cliché Date Plans

Five replayable mission phases and ten fast-start date quests (`MK-I` to `MK-X`) for a long-distance duo who already did every normal online date.

### Protocol Phases (Pick Any Vibe Tonight)
1. **PHASE 01 — GLOBAL RECON** (`MK-I`, `MK-III`): Street View escapes, midnight global radio, and real-time flight/ship spy stories.
2. **PHASE 02 — WEIRD INTERNET DIGS** (`MK-II`, `MK-IV`, `MK-VI`): Forgotten art museums, city surplus auctions, and zero-view 90s time capsules.
3. **PHASE 03 — LIVE CHAOS & IMPROV** (`MK-V`, `MK-VII`, `MK-VIII`): Blind-swap slide decks, music-roulette dares, and browser live-coding sprints.
4. **PHASE 04 & 05 — CO-OP EMPIRE & AI LABS** (`MK-IX`, `MK-X` + Part 1): Pair a 2-player Roblox Tycoon or weird free Steam game with your own custom AI sidekick.

---

### Date Blueprints (`MK-I` through `MK-X`)

#### `MK-I` // BLIND STREET VIEW EXTRACTION
- **Phase & Time:** `Phase 01: Global Recon` · 45 min · [MapCrunch](https://www.mapcrunch.com/) · [Geotastic](https://geotastic.net/)
- **Hook:** One partner drops into a mystery Street View spot on Earth while the other guides them to safety using voice clues alone.
- **Steps:**
  - Explorer opens **MapCrunch**, hits **Go** with the minimap hidden, and either hides their screen or shares *only* the road view without zooming out.
  - Navigator asks for details (*"What language is on that sign? Which side are cars driving on?"*) and directs every left or right turn.
  - Find a bus stop, train station, or harbor and call the exact country before a 12-minute timer runs out, then swap roles.
- **Win Condition:** Escape 2 mystery countries in a row; loser buys the winner a drink or snack inspired by that country.

---

#### `MK-II` // WIKI-RACE & WEIRD ART MUSEUM
- **Phase & Time:** `Phase 02: Weird Internet Digs` · 45 min · [The Wiki Game](https://www.thewikigame.com/) · [Wikipedia Speedruns](https://wikispeedruns.com/) · [The Public Domain Review](https://publicdomainreview.org/)
- **Hook:** Speedrun weird Wikipedia rabbit holes, then curate an absurd vintage art show explaining the lore of the two of you.
- **Steps:**
  - Race from a random Wikipedia page to a silly target (like *Cheese Rolling* or *Tony Stark*) without clicking `United States`, `Philosophy`, or `World War II`.
  - Open **The Public Domain Review** and take 10 quiet minutes grabbing four bizarre old illustrations, ghost photos, or weird medical charts.
  - Share screens and give a deadpan museum audio-guide tour explaining *"The True History of Sahil's Heart"* through your four picks.
- **Win Condition:** Crown the funniest museum tour and save the weirdest artwork into a shared folder.

---

#### `MK-III` // PLANETARY EAVESDROP & SPY FLIGHT
- **Phase & Time:** `Phase 01: Global Recon` · 45 min · [Radio Garden](https://radio.garden/) · [EarthCam](https://www.earthcam.com/) · [Flightradar24](https://www.flightradar24.com/) · [MarineTraffic](https://www.marinetraffic.com/)
- **Hook:** Mix live local radio from across the world, a rainy street camera, and a real moving ship or plane into an instant improvised thriller.
- **Steps:**
  - Spin the 3D globe on **Radio Garden** eyes-closed and click a random small town after midnight to catch their wildest local station.
  - Pull up an **EarthCam** stream in that timezone so the street view matches your mystery radio soundtrack.
  - Click one real cargo ship on **MarineTraffic** or red-eye flight on **Flightradar24** and invent a 15-minute spy plot about what secret item is aboard.
- **Win Condition:** Finish a ridiculous 3-act heist story before your chosen plane lands or ship reaches port.

---

#### `MK-IV` // CURSED SURPLUS & THRIFT AUCTION
- **Phase & Time:** `Phase 02: Weird Internet Digs` · 45 min · [GovDeals](https://www.govdeals.com/) · [ShopGoodwill](https://shopgoodwill.com/)
- **Hook:** Raid real government surplus auctions and unhinged thrift listings to furnish your future Stark supervillain bunker.
- **Steps:**
  - Set a fake $5,000 Stark budget (or a real $15 limit if you want to mail each other something weird!) and set a 15-minute foraging timer.
  - Find 3 live items: 1 ridiculous surplus lot on **GovDeals** (like 400 library chairs or an old airport tug), 1 cursed **ShopGoodwill** oddity, and 1 item that screams your partner's personality.
  - Pitch your 3-item bunker kit over screenshare and debate whose haul survives the apocalypse better.
- **Win Condition:** Vote on the single weirdest item (real-life mode: secretly order and mail a <$15 thrift find with a *"STARK SUPPLY DROP"* note).

---

#### `MK-V` // BLIND-SWAP SHARK TANK SLIDES
- **Phase & Time:** `Phase 03: Live Chaos` · 50 min · [Neal.fun](https://neal.fun/) · Google Slides / Figma
- **Hook:** Flip normal PowerPoint Night upside down by building a 5-slide deck *for your partner* to present completely blind on the spot.
- **Steps:**
  - Open two secret 5-slide decks and take 12 minutes to build your partner's deck with zero peeking.
  - Pick an absurd theme (*"Proof Sahil Runs an Underground Cheese Cartel"* or *"Our Totally Illegal 48-Hour Startup"*) packed with fake charts and weird **Neal.fun** screenshots.
  - Swap screenshares—each partner must pitch their unseen slides with confident TED-Talk energy without pausing or asking *"wait, what?"*
- **Win Condition:** Present all 5 surprise slides cleanly without breaking character or saying *"um"* more than three times.

---

#### `MK-VI` // VHS TIME-MACHINE & EXTINCT SOUNDS
- **Phase & Time:** `Phase 02: Weird Internet Digs` · 45 min · [Museum of Endangered Sounds](http://www.museumofendangeredsounds.com/) · [Astronaut.io](https://astronaut.io/) · [Internet Archive VHS Vault](https://archive.org/details/vhsvault) · [My90sTV](https://www.my90stv.com/) · [Window Swap](https://www.window-swap.com/)
- **Hook:** Trade streaming algorithms for zero-view home videos, 1990s cable commercials, and long-lost dial-up tech chimes.
- **Steps:**
  - Blind-quiz each other on **Museum of Endangered Sounds** to guess forgotten dial-up modems, flip phones, and cassette clicks fastest.
  - Surf random zero-view clips on **Astronaut.io** or weird tapes in the **Internet Archive VHS Vault** and narrate them like fake shared childhood memories.
  - Wind down watching rain outside a stranger's apartment on **Window Swap** while picking a cheesy **My90sTV** commercial slogan to quote all week.
- **Win Condition:** Uncover at least one surreal video with under 50 views and adopt a cheesy retro slogan as your weekly catchphrase.

---

#### `MK-VII` // J.A.R.V.I.S. GENRE ROULETTE TRUTH-OR-DARE
- **Phase & Time:** `Phase 03: Live Chaos` · 45 min · [Every Noise at Once](https://everynoise.com/)
- **Hook:** Spin a giant map of 6,000+ bizarre music micro-genres where every wrong guess triggers a fast digital dare or sharp truth question.
- **Steps:**
  - Give yourselves 3 Skip Tokens total, then click blindly on **Every Noise at Once** to sample an obscure genre (*vapor twitch*, *medieval folk*).
  - Your partner gets 10 seconds to guess the genre vibe—if they miss, they do a 45-second digital dare (like reading their 5th oldest Note or showing their weirdest open tab).
  - Alternate dares with high-signal truths (*"What tiny thing did I do recently that unexpectedly made your whole week?"*) to charge the Heart Core.
- **Win Condition:** Complete 6 combined truths and dares to hit 100% Arc Reactor charge without burning all 3 Skip Tokens.

---

#### `MK-VIII` // LIVE-CODED BEAT + WALKING TOUR DETECTIVE
- **Phase & Time:** `Phase 03: Live Chaos` · 45 min · [Strudel.cc](https://strudel.cc/) · [City Guesser](https://virtualvacation.us/guess)
- **Hook:** One partner acts as a live browser DJ making chaotic beats while the other plays street detective on real first-person global walking tours.
- **Steps:**
  - Partner A opens **Strudel.cc** and runs a simple drum pattern (`s("bd sd [bd bd] sd")`), speeding up the tempo as clues heat up.
  - Partner B watches a mystery walking video on **City Guesser** listening for street accents, signs, and crosswalk beeps while Partner A scores the suspense live.
  - Swap DJ and Detective roles every round, then co-edit one wild synth loop together at the end.
- **Win Condition:** Nail 3 consecutive City Guesser countries while keeping a live Strudel groove running underneath.

---

#### `MK-IX` // MARK-I CO-OP EMPIRE NIGHT (Roblox 2-Player Tycoon + Victory Synths)
- **Phase & Time:** `Phase 04: Co-Op Empire` · 2 hr session · Curated #1 Roblox 2-Player Tycoon *(see `games-dossier.md`)* · [Strudel.cc](https://strudel.cc/) or [Tone.js](https://github.com/Tonejs/Tone.js)
- **Hook:** Turn a classic 2-Player Roblox Tycoon into a strict Stark Industries workshop challenge with custom synth fanfares for every big upgrade.
- **Steps:**
  - Lock in split roles: **Player 1 = Stark CFO** (runs cash droppers and base shields) and **Player 2 = Field Architect** (builds upper floors, raids neighbors, and grabs gadgets).
  - Whenever either partner unlocks a major suit upgrade or Rebirth, pause 10 seconds to fire off a ridiculous victory beat in **Strudel.cc**.
  - Whenever an enemy invades your tycoon, yell *"HOUSE PARTY PROTOCOL!"*—halt all vanity builds and funnel every coin into chaotic traps and turrets.
- **Win Condition:** Hit 1 joint Rebirth (or max out your dual mega-base) without triggering a CFO budget war.

---

#### `MK-X` // AI HECKLER OVERDRIVE (Weird Free Steam Game + Voice Co-Pilot)
- **Phase & Time:** `Phase 04 + 05: Ultimate Hybrid Arc` · 2–3 hr mega-date · Curated Free Weird Steam Game *(see `games-dossier.md`)* · `MK-IX` Voice Butler or `MK-XI` Chaos DM
- **Hook:** Spend an hour building a cheeky AI voice sidekick, then take it into a bizarre free Steam game so it heckles every terrible move live.
- **Steps:**
  - Complete a quick sprint of **MK-IX Voice Butler** or **MK-XI Chaos DM** preloaded with your favorite jokes and nicknames.
  - Launch a weird free Steam game from the Games Dossier (co-op or screenshare backseat mode, where whoever holds the mouse must obey the co-pilot and AI!).
  - Type or speak every disaster or weird plot twist to your AI narrator so it roasts you live and saves the chaos into your duo incident log.
- **Win Condition:** Finish a full game chapter with at least 5 real gameplay disasters logged into permanent duo lore.

---

## PART 3: QUICK VERIFIED LINK DIRECTORY

### Open-Source AI & Creative Coding Links
- Chatterbox TTS: https://github.com/resemble-ai/chatterbox · https://huggingface.co/ResembleAI/chatterbox
- Kokoro-82M: https://github.com/hexgrad/kokoro · https://huggingface.co/hexgrad/Kokoro-82M
- Fish Speech: https://github.com/fishaudio/fish-speech · https://huggingface.co/fishaudio/fish-speech-1
- Ollama: https://github.com/ollama/ollama
- Pydantic AI: https://github.com/pydantic/pydantic-ai
- SillyTavern: https://github.com/SillyTavern/SillyTavern
- FastRTC & Gradio: https://github.com/gradio-app/fastrtc · https://github.com/gradio-app/gradio
- whisper.cpp: https://github.com/ggml-org/whisper.cpp
- SpeechBrain: https://github.com/speechbrain/speechbrain · https://huggingface.co/speechbrain/emotion-recognition-wav2vec2-IEMOCAP
- Google AI Edge MediaPipe: https://github.com/google-ai-edge/mediapipe
- Hydra Synth & Meyda & glslCanvas: https://github.com/hydra-synth/hydra · https://github.com/meyda/meyda · https://github.com/patriciogonzalezvivo/glslCanvas
- ComfyUI & Flux Guide: https://github.com/comfyanonymous/ComfyUI · https://comfyanonymous.github.io/ComfyUI_examples/flux/
- StreamDiffusion & Diffusers: https://github.com/mit-han-lab/streamdiffusion · https://github.com/huggingface/diffusers
- FLUX.1 [schnell] & Google SigLIP: https://huggingface.co/black-forest-labs/FLUX.1-schnell · https://huggingface.co/google/siglip-base-patch16-384
- AI Toolkit: https://github.com/ostris/ai-toolkit
- fal-js & huggingface.js: https://github.com/fal-ai/fal-js · https://github.com/huggingface/huggingface.js
- Demucs & RVC: https://github.com/facebookresearch/demucs · https://github.com/adefossez/demucs · https://github.com/RVC-Project/Retrieval-based-Voice-Conversion-WebUI
- AudioCraft & Stable Audio Open: https://github.com/facebookresearch/audiocraft · https://huggingface.co/stabilityai/stable-audio-open-1.0 · https://github.com/Stability-AI/stable-audio-tools
- Tone.js & Strudel: https://github.com/Tonejs/Tone.js · https://codeberg.org/uzu/strudel
- OpenAI CLIP & Sentence-Transformers & Transformers & Transformers.js: https://github.com/openai/CLIP · https://huggingface.co/openai/clip-vit-base-patch32 · https://github.com/huggingface/sentence-transformers · https://github.com/huggingface/transformers · https://github.com/huggingface/transformers.js
- UMAP & Three.js & Embedding Refs: https://github.com/lmcinnes/umap · https://github.com/mrdoob/three.js · https://github.com/fr1ll/clip-plot · https://github.com/shiffman/Clustering-Umap-Embeddings
- LivePortrait: https://github.com/KwaiVGI/LivePortrait

### Anti-Cliché Web Date Portals
- MapCrunch: https://www.mapcrunch.com/
- Geotastic: https://geotastic.net/
- Radio Garden: https://radio.garden/
- EarthCam: https://www.earthcam.com/
- Flightradar24: https://www.flightradar24.com/
- MarineTraffic: https://www.marinetraffic.com/
- The Wiki Game / Wikipedia Speedruns: https://www.thewikigame.com/ · https://wikispeedruns.com/
- The Public Domain Review: https://publicdomainreview.org/
- GovDeals & ShopGoodwill: https://www.govdeals.com/ · https://shopgoodwill.com/
- Neal.fun: https://neal.fun/
- Internet Archive VHS Vault: https://archive.org/details/vhsvault
- My90sTV & Astronaut.io: https://www.my90stv.com/ · https://astronaut.io/
- Museum of Endangered Sounds & Window Swap: http://www.museumofendangeredsounds.com/ · https://www.window-swap.com/
- Every Noise at Once: https://everynoise.com/
- Strudel.cc & City Guesser: https://strudel.cc/ · https://virtualvacation.us/guess
