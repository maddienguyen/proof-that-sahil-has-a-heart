import type { NicheAiProject } from '../types';

export const NICHE_AI_PROJECTS: NicheAiProject[] = [
  {
    id: 'ai-mk-9-jarvis-copilot',
    code: 'MK-IX',
    title: 'J.A.R.V.I.S. Inside-Joke Voice & Sarcasm Co-Pilot',
    hook: 'Clone each other’s deadpan voices from 10-second clips and trigger live Stark telemetry roasts & fake Palladium alerts during Discord calls.',
    category: 'Voice / Co-Pilot',
    timeEstimate: '2.5–3 hr date sprint',
    difficulty: 'Weekend Hack',
    stack: [
      { name: 'Chatterbox TTS', url: 'https://github.com/resemble-ai/chatterbox' },
      { name: 'Kokoro-82M', url: 'https://github.com/hexgrad/kokoro' },
      { name: 'Ollama', url: 'https://github.com/ollama/ollama' },
      { name: 'Pydantic AI', url: 'https://github.com/pydantic/pydantic-ai' },
      { name: 'FastRTC', url: 'https://github.com/gradio-app/fastrtc' },
      { name: 'Gradio', url: 'https://github.com/gradio-app/gradio' },
    ],
    p1Role:
      'Authors the secret "Inside-Joke & Banned Cliché Dictionary" prompts and wires the Gradio + FastRTC live soundboard.',
    p2Role:
      'Sahil records three 10–15s reference clips (deadpan butler, whisper, panicked engineer) and builds the Ollama + Pydantic AI trigger engine.',
    chaosMode:
      'Pipe live mic audio via whisper.cpp (github.com/ggml-org/whisper.cpp) so J.A.R.V.I.S. eavesdrops for "I’m fine" or "one more round" and interrupts uninvited.',
    outputArtifact:
      'A real-time WebRTC Stark AI soundboard speaking in your voices with structured roast & exaggeration telemetry.',
    energyPower: 25,
  },
  {
    id: 'ai-mk-10-heart-telemetry',
    code: 'MK-X',
    title: 'HEART-TELEMETRY: "Is Sahil Actually Awake?" Shader Oracle',
    hook: 'Replace sleepy video calls with a live WebGL Arc Reactor shader driven by vocal pitch, Meyda audio energy, MediaPipe blinks, and SpeechBrain emotion scores.',
    category: 'Audio / Shader',
    timeEstimate: '2–3 hr date sprint',
    difficulty: 'Unhinged Lab',
    stack: [
      { name: 'SpeechBrain SER', url: 'https://github.com/speechbrain/speechbrain' },
      { name: 'MediaPipe', url: 'https://github.com/google-ai-edge/mediapipe' },
      { name: 'Meyda Audio', url: 'https://github.com/meyda/meyda' },
      { name: 'Hydra Synth', url: 'https://github.com/hydra-synth/hydra' },
      { name: 'glslCanvas', url: 'https://github.com/patriciogonzalezvivo/glslCanvas' },
    ],
    p1Role:
      'Live-codes the Arc Reactor GLSL / Hydra pixel shader so plasma RPM, cyan-to-crimson flares, and glitch pulses react to Sahil’s emotion scores.',
    p2Role:
      'Sahil builds the browser telemetry stream using Meyda (RMS + spectral centroid) and MediaPipe Face Mesh (blink duration & head droop angle).',
    chaosMode:
      'Trigger a "CRITICAL CORE SILENCE // SUSPECTED NAP" red strobe alarm after 20s of silence until Sahil executes a MediaPipe double-eyebrow-raise override.',
    outputArtifact:
      'Live browser-based Proof-of-Pulse Arc Reactor visualizer synced to real voice cadence and micro-expressions.',
    energyPower: 30,
  },
  {
    id: 'ai-mk-11-stark-lore-dm',
    code: 'MK-XI',
    title: 'STARK-LORE: Unhinged Relationship Chaos Dungeon Master',
    hook: 'A schema-enforced AI Game Master grounded in your inside jokes, travel disasters, and weird Steam game bosses that mutates a persistent JSON inventory.',
    category: 'Memory / Narrative',
    timeEstimate: '2 hr date sprint',
    difficulty: 'Plug & Play',
    stack: [
      { name: 'Pydantic AI', url: 'https://github.com/pydantic/pydantic-ai' },
      { name: 'Ollama', url: 'https://github.com/ollama/ollama' },
      { name: 'SillyTavern', url: 'https://github.com/SillyTavern/SillyTavern' },
      { name: 'FLUX.1 [schnell]', url: 'https://huggingface.co/black-forest-labs/FLUX.1-schnell' },
      { name: 'Diffusers', url: 'https://github.com/huggingface/diffusers' },
    ],
    p1Role:
      'Writes the SillyTavern WorldInfo "Relationship Lorebook" — turning inside jokes into cursed relics and exaggeration-fueled NPCs.',
    p2Role:
      'Sahil defines the Pydantic CampaignState & InventoryUpdate schemas (Suit Integrity %, Petty Points, Gas Station Artifact slots).',
    chaosMode:
      'Pipe every boss encounter summary straight into FLUX.1 [schnell] to mint a 16-bit pixel trading card of your party’s disaster in under 3 seconds.',
    outputArtifact:
      'Playable persistent relationship RPG engine + exportable Stark Field Incident JSON & scene trading cards.',
    energyPower: 25,
  },
  {
    id: 'ai-mk-12-dream-telephone',
    code: 'MK-XII',
    title: 'DREAM-TELEPHONE: Adversarial Latent-Space Prompt Relay',
    hook: 'Gartic Phone hijacked by diffusion models — Partner A encodes a real memory into 4 cryptic words, Partner B sees ONLY the image and steers via stick-figure ControlNet lines.',
    category: 'Diffusion / Game',
    timeEstimate: '2–2.5 hr date sprint',
    difficulty: 'Unhinged Lab',
    stack: [
      { name: 'ComfyUI', url: 'https://github.com/comfyanonymous/ComfyUI' },
      { name: 'StreamDiffusion', url: 'https://github.com/mit-han-lab/streamdiffusion' },
      { name: 'Google SigLIP', url: 'https://huggingface.co/google/siglip-base-patch16-384' },
      { name: 'FLUX.1 [schnell]', url: 'https://huggingface.co/black-forest-labs/FLUX.1-schnell' },
      { name: 'AI Toolkit LoRA', url: 'https://github.com/ostris/ai-toolkit' },
      { name: 'Transformers', url: 'https://github.com/huggingface/transformers' },
      { name: 'huggingface.js', url: 'https://github.com/huggingface/huggingface.js' },
    ],
    p1Role:
      'Builds the SigLIP cosine-similarity judge that scores how close the final mutated image still lands to the secret memory ("Neural Telepathy Index: 0–100%").',
    p2Role:
      'Sahil assembles the ComfyUI / StreamDiffusion relay graph accepting text conditioning + blind Canny doodle inputs.',
    chaosMode:
      'Train a 20-minute micro-LoRA on 10 goofy couple photos via ostris/ai-toolkit (github.com/ostris/ai-toolkit) so every hallucinated dream sneaks one of you in.',
    outputArtifact:
      'Blind turn-based diffusion telephone game with automated SigLIP telepathy scorecards.',
    energyPower: 25,
  },
  {
    id: 'ai-mk-13-sonic-forge',
    code: 'MK-XIII',
    title: 'SONIC-FORGE: Stem-Split AI Voice Duet & Call Foley Synth',
    hook: 'Isolate vocals from an unhinged 2000s guilty-pleasure track with Demucs, swap in RVC voice-converted singing, and synthesize custom Stark workshop background ambiance.',
    category: 'Audio / Music',
    timeEstimate: '2.5–3 hr date sprint',
    difficulty: 'Weekend Hack',
    stack: [
      { name: 'Demucs', url: 'https://github.com/facebookresearch/demucs' },
      { name: 'RVC WebUI', url: 'https://github.com/RVC-Project/Retrieval-based-Voice-Conversion-WebUI' },
      { name: 'AudioCraft', url: 'https://github.com/facebookresearch/audiocraft' },
      { name: 'Stable Audio Open', url: 'https://huggingface.co/stabilityai/stable-audio-open-1.0' },
      { name: 'Fish Speech', url: 'https://github.com/fishaudio/fish-speech' },
      { name: 'Tone.js', url: 'https://github.com/Tonejs/Tone.js' },
    ],
    p1Role:
      'Processes vocal stems through RVC voice conversion, balances EQ/reverb in a custom Tone.js browser mixer, and premieres the cursed duet live.',
    p2Role:
      'Sahil runs Demucs (htdemucs) stem separation and generates Malibu workshop rain + 8-bit synth hum beds in AudioCraft / Stable Audio Open.',
    chaosMode:
      'Inject a dramatic spoken-word bridge generated with Fish Speech (github.com/fishaudio/fish-speech) using [whisper] and [laughing] tags mid-chorus.',
    outputArtifact:
      'A playable cursed couple duet MP3 + bespoke ambient focus soundscape loop for future calls.',
    energyPower: 25,
  },
  {
    id: 'ai-mk-14-constellation',
    code: 'MK-XIV',
    title: 'CONSTELLATION: 3D Semantic Memory Star-Map',
    hook: 'Embed 200+ chaotic shared screenshots, weird photos, and inside-joke quotes with CLIP + UMAP into a flyable Three.js Stark Hologram Nebula.',
    category: '3D / Embeddings',
    timeEstimate: '2.5–3 hr date sprint',
    difficulty: 'Weekend Hack',
    stack: [
      { name: 'OpenAI CLIP', url: 'https://github.com/openai/CLIP' },
      { name: 'Sentence-Transformers', url: 'https://github.com/huggingface/sentence-transformers' },
      { name: 'UMAP', url: 'https://github.com/lmcinnes/umap' },
      { name: 'Three.js', url: 'https://github.com/mrdoob/three.js' },
      { name: 'Transformers.js', url: 'https://github.com/huggingface/transformers.js' },
    ],
    p1Role:
      'Builds the Three.js star-map HUD with glowing Arc Reactor cyan nodes, hover thumbnails, custom nebula labels, and a "Warp Tour" orbit mode.',
    p2Role:
      'Sahil writes the Python CLIP + UMAP(n_components=3, metric="cosine") projection script exporting clean 3D coordinates + memory metadata JSON.',
    chaosMode:
      'Add live in-browser semantic search via Transformers.js — type "cursed airport coffee" and watch cyan lasers link the top-5 closest memory stars.',
    outputArtifact:
      'An interactive 3D galaxy clustering your funniest shared eras ("Brainrot Cluster", "Food Crimes", "Peak Romance Core").',
    energyPower: 25,
  },
  {
    id: 'ai-mk-15-puppet-hud',
    code: 'MK-XV',
    title: 'PUPPET-HUD: Live Portrait Hologram & Dramatic Translator',
    hook: 'Puppet a Baroque painting of Sahil or a pixel Iron Man bust with your real webcam blinks & lip-sync while live STT translates small talk into dramatic Stark telemetry.',
    category: 'Video / Live Call',
    timeEstimate: '2 hr date sprint',
    difficulty: 'Plug & Play',
    stack: [
      { name: 'LivePortrait', url: 'https://github.com/KwaiVGI/LivePortrait' },
      { name: 'Transformers.js', url: 'https://github.com/huggingface/transformers.js' },
      { name: 'whisper.cpp', url: 'https://github.com/ggml-org/whisper.cpp' },
      { name: 'FastRTC', url: 'https://github.com/gradio-app/fastrtc' },
      { name: 'Gradio', url: 'https://github.com/gradio-app/gradio' },
    ],
    p1Role:
      'Wires live Whisper transcription + a Stark Telemetry Translator converting "hungry" or "miss you" into "PALLADIUM RESERVES CRITICAL" subtitles.',
    p2Role:
      'Sahil stands up the LivePortrait + FastRTC webcam driver loaded with 4 cursed portraits (medieval knight, retro pixel helmet, dramatic cat, baby photos).',
    chaosMode:
      'Identity Inversion Protocol: puppet EACH OTHER’S faces via LivePortrait while speaking through each other’s cloned Chatterbox/Kokoro voices for 15 minutes.',
    outputArtifact:
      'A playable hologram puppet call rig with real-time melodramatic Stark Mission Transcript captions.',
    energyPower: 20,
  },
];
