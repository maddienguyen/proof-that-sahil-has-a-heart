import type { NicheAiProject } from '../types';

export const NICHE_AI_PROJECTS: NicheAiProject[] = [
  {
    id: 'ai-mk-9-jarvis-copilot',
    code: 'MK-IX',
    title: 'Inside-Joke Voice Butler',
    hook: 'Record three quick 10-second voice notes of yourselves and turn them into a sarcastic Stark AI butler who knows your inside jokes. Hit a button on Discord calls to make it roast Sahil, fire fake suit alerts, or announce dramatic entrances in your own voices.',
    category: 'Voice / Co-Pilot',
    timeEstimate: '2–3 hr sprint',
    difficulty: 'Weekend Hack',
    stack: [
      { name: 'Chatterbox TTS', url: 'https://github.com/resemble-ai/chatterbox' },
      { name: 'Kokoro-82M', url: 'https://github.com/hexgrad/kokoro' },
      { name: 'Ollama', url: 'https://github.com/ollama/ollama' },
      { name: 'Gradio', url: 'https://github.com/gradio-app/gradio' },
      { name: 'FastRTC', url: 'https://github.com/gradio-app/fastrtc' },
      { name: 'whisper.cpp', url: 'https://github.com/ggml-org/whisper.cpp' },
    ],
    p1Role:
      'Write the secret list of inside jokes and banned clichés, then set up the one-click Gradio soundboard buttons for your call.',
    p2Role:
      'Record three goofy voice clips (deadpan butler, dramatic whisper, panicked engineer) and connect the local AI text brain with Ollama.',
    funTwist:
      'Hook up whisper.cpp so the AI eavesdrops and interrupts uninvited whenever someone says "I’m fine" or "just one more round."',
    energyPower: 25,
  },
  {
    id: 'ai-mk-10-heart-telemetry',
    code: 'MK-X',
    title: '"Is Sahil Awake?" Glowing Mood Ring',
    hook: 'Build a glowing pixel Arc Reactor on your screen that listens to your call and watches your webcam live. When Sahil laughs or gets hype, the core spins electric cyan; if he zones out or gets sleepy, it flashes warning red like a suit malfunction.',
    category: 'Audio / Visual',
    timeEstimate: '2–3 hr sprint',
    difficulty: 'Unhinged Lab',
    stack: [
      { name: 'MediaPipe', url: 'https://github.com/google-ai-edge/mediapipe' },
      { name: 'SpeechBrain', url: 'https://github.com/speechbrain/speechbrain' },
      { name: 'Hydra Synth', url: 'https://github.com/hydra-synth/hydra' },
      { name: 'Meyda', url: 'https://github.com/meyda/meyda' },
      { name: 'glslCanvas', url: 'https://github.com/patriciogonzalezvivo/glslCanvas' },
    ],
    p1Role:
      'Customize the glowing Arc Reactor colors and pulse animations in Hydra so they react live to Sahil’s voice and mood.',
    p2Role:
      'Connect the browser mic and webcam trackers so they quietly spot voice volume, smiles, and slow blinks.',
    funTwist:
      'Add a 20-second quiet-room alarm that strobes the screen red until Sahil raises both eyebrows at the camera to prove he’s awake.',
    energyPower: 30,
  },
  {
    id: 'ai-mk-11-stark-lore-dm',
    code: 'MK-XI',
    title: 'Inside-Joke Chaos Dungeon Master',
    hook: 'Make a chaotic AI storyteller that runs a custom choose-your-own-adventure packed with your real memories, pets, weird trips, and inside jokes. It tracks your suit health, petty points, and silly backpack items so your terrible choices stick.',
    category: 'Story / Game',
    timeEstimate: '2 hr sprint',
    difficulty: 'Plug & Play',
    stack: [
      { name: 'SillyTavern', url: 'https://github.com/SillyTavern/SillyTavern' },
      { name: 'Ollama', url: 'https://github.com/ollama/ollama' },
      { name: 'Pydantic AI', url: 'https://github.com/pydantic/pydantic-ai' },
      { name: 'FLUX.1 schnell', url: 'https://huggingface.co/black-forest-labs/FLUX.1-schnell' },
      { name: 'Diffusers', url: 'https://github.com/huggingface/diffusers' },
    ],
    p1Role:
      'Fill out the SillyTavern "Duo Lorebook" turning your favorite inside jokes into magical relics and pets into dramatic sidekicks.',
    p2Role:
      'Set up the local AI brain and a simple scoreboard that tracks your suit health, points, and shared inventory items.',
    funTwist:
      'Let FLUX.1 schnell draw an instant cursed 16-bit trading card whenever one of you triggers a major disaster.',
    energyPower: 25,
  },
  {
    id: 'ai-mk-12-dream-telephone',
    code: 'MK-XII',
    title: 'AI Picture Telephone',
    hook: 'Play broken telephone using an AI picture maker instead of a sketchbook. You type a secret inside memory to spawn an image; Sahil sees only that picture — never your prompt — and steers the next image using rough stick-figure doodles or mood words.',
    category: 'Picture / Game',
    timeEstimate: '2–2.5 hr sprint',
    difficulty: 'Unhinged Lab',
    stack: [
      { name: 'ComfyUI', url: 'https://github.com/comfyanonymous/ComfyUI' },
      { name: 'StreamDiffusion', url: 'https://github.com/mit-han-lab/streamdiffusion' },
      { name: 'FLUX.1 schnell', url: 'https://huggingface.co/black-forest-labs/FLUX.1-schnell' },
      { name: 'Google SigLIP', url: 'https://huggingface.co/google/siglip-base-patch16-384' },
      { name: 'AI Toolkit', url: 'https://github.com/ostris/ai-toolkit' },
    ],
    p1Role:
      'Build the funny "Mind-Reader Score (0–100%)" reveal at the end that guesses how close the final picture stayed to your secret memory.',
    p2Role:
      'Set up the turn-based drawing and image generator screen that hides every previous text clue.',
    funTwist:
      'Train a mini custom photo filter in 20 minutes with AI Toolkit so every hallucinated scene sneaks one of your faces or an Arc Reactor into the background.',
    energyPower: 25,
  },
  {
    id: 'ai-mk-13-sonic-forge',
    code: 'MK-XIII',
    title: 'AI Voice-Swap Karaoke Duet',
    hook: 'Pull the vocals cleanly out of a guilty-pleasure banger, swap the original singer with AI versions of your own voices, and remix the track together. You can also generate cozy or weird custom background loops — like rain on Tony Stark’s workshop window.',
    category: 'Music / Audio',
    timeEstimate: '2.5–3 hr sprint',
    difficulty: 'Weekend Hack',
    stack: [
      { name: 'Demucs', url: 'https://github.com/facebookresearch/demucs' },
      { name: 'RVC WebUI', url: 'https://github.com/RVC-Project/Retrieval-based-Voice-Conversion-WebUI' },
      { name: 'AudioCraft', url: 'https://github.com/facebookresearch/audiocraft' },
      { name: 'Stable Audio Open', url: 'https://huggingface.co/stabilityai/stable-audio-open-1.0' },
      { name: 'Tone.js', url: 'https://github.com/Tonejs/Tone.js' },
      { name: 'Fish Speech', url: 'https://github.com/fishaudio/fish-speech' },
    ],
    p1Role:
      'Swap your voices onto the vocal tracks with RVC and mix the levels in a simple Tone.js browser deck for a live premiere.',
    p2Role:
      'Split your chosen songs into clean vocal and instrumental tracks with Demucs and create two custom ambient background loops.',
    funTwist:
      'Drop a dramatic fake spoken-word bridge right in the middle of the song using Fish Speech with whispers and laughs.',
    energyPower: 25,
  },
  {
    id: 'ai-mk-14-constellation',
    code: 'MK-XIV',
    title: '3D Memory Star-Map',
    hook: 'Gather 200+ goofy camera-roll photos, weird chat screenshots, and inside jokes, and let AI sort them by vibe into a glowing 3D star-map you can fly through together. Similar memories group into clusters — like "2 AM Brainrot" or "Chaotic Travel" — that you name together.',
    category: '3D / Memories',
    timeEstimate: '2.5–3 hr sprint',
    difficulty: 'Weekend Hack',
    stack: [
      { name: 'OpenAI CLIP', url: 'https://github.com/openai/CLIP' },
      { name: 'Sentence-Transformers', url: 'https://github.com/huggingface/sentence-transformers' },
      { name: 'UMAP', url: 'https://github.com/lmcinnes/umap' },
      { name: 'Three.js', url: 'https://github.com/mrdoob/three.js' },
      { name: 'Transformers.js', url: 'https://github.com/huggingface/transformers.js' },
    ],
    p1Role:
      'Style the flyable Three.js galaxy with cyan reactor stars, hover photo pop-ups, and custom cluster names.',
    p2Role:
      'Run the quick starter script that groups your shared folder of photos and favorite text quotes into 3D star spots by theme.',
    funTwist:
      'Add a search box right in the galaxy so typing "cursed airport coffee" shoots a glowing cyan beam to the matching memories.',
    energyPower: 25,
  },
  {
    id: 'ai-mk-15-puppet-hud',
    code: 'MK-XV',
    title: 'Live Portrait Mask & Dramatic Captions',
    hook: 'Swap normal video call boxes for an animated Renaissance painting of Sahil, a pixel Iron Man helmet, or a grumpy cat that copies your exact blinks, tilts, and talking live. Meanwhile, automatic captions secretly rewrite everyday chatter into dramatic Stark mission logs.',
    category: 'Video / Call Rig',
    timeEstimate: '2 hr sprint',
    difficulty: 'Plug & Play',
    stack: [
      { name: 'LivePortrait', url: 'https://github.com/KwaiVGI/LivePortrait' },
      { name: 'Transformers.js', url: 'https://github.com/huggingface/transformers.js' },
      { name: 'whisper.cpp', url: 'https://github.com/ggml-org/whisper.cpp' },
      { name: 'Gradio', url: 'https://github.com/gradio-app/gradio' },
      { name: 'FastRTC', url: 'https://github.com/gradio-app/fastrtc' },
    ],
    p1Role:
      'Wire the live caption filter that turns mundane phrases like "I’m hungry" or "miss you" into "CORE FUEL DEPLETED" and "SIGNAL DESYNC DETECTED."',
    p2Role:
      'Hook up your webcam to LivePortrait and load four ridiculous character portraits you can hot-swap mid-call.',
    funTwist:
      'Try the Identity Swap: wear each other’s animated portraits on video while using each other’s cloned AI voices for 15 minutes straight.',
    energyPower: 20,
  },
];
