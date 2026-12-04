import type { LoadoutEntry, RouletteSelection } from '../types';

const CATEGORY_LABELS: Record<LoadoutEntry['category'], string> = {
  'date-plan': 'HEART PROTOCOL QUEST',
  steam: 'WEIRD FREE STEAM GAME',
  roblox: '2P ROBLOX TYCOON',
  'ai-lab': 'NICHE AI MINI-BUILD',
};

export function formatMissionBriefForSahil(
  loadout: LoadoutEntry[],
  powerPercent: number
): string {
  const header = [
    '⚡ **J.A.R.V.I.S. // OPERATION: PROOF SAHIL HAS A HEART** ⚡',
    `> Arc Reactor Output: **${powerPercent}%** ${powerPercent >= 100 ? '[OVERDRIVE UNLOCKED]' : ''}`,
    '> Anti-Cliché Compliance: **100%** (No Teleparty. No generic board games.)',
    '',
  ];

  if (loadout.length === 0) {
    return [
      ...header,
      'Mission Loadout is currently empty — spin J.A.R.V.I.S. Roulette or Lock In targets from the Stark HUD to brief Sahil.',
    ].join('\n');
  }

  const lines = loadout.map((item, idx) => {
    const num = String(idx + 1).padStart(2, '0');
    const urlPart = item.url ? ` — ${item.url}` : '';
    return `**[${num}] ${CATEGORY_LABELS[item.category]}**: ${item.title}\n    _${item.subtitle}_${urlPart}`;
  });

  return [
    ...header,
    '**TONIGHT’S LOCKED-IN DEPLOYMENT:**',
    ...lines,
    '',
    'Reply **"SUIT UP"** with your snack status so we can spin up the reactor.',
  ].join('\n');
}

export function formatRouletteBrief(selection: RouletteSelection): string {
  const gameLine =
    selection.game.kind === 'steam'
      ? `🎮 **WEIRD FREE STEAM**: ${selection.game.item.title} (${selection.game.item.playModeLabel}) — ${selection.game.item.steamUrl}\n    Rule: _${selection.game.item.dateChallenge}_`
      : `🏗️ **2P ROBLOX TYCOON**: ${selection.game.item.title} — ${selection.game.item.robloxUrl}\n    Banter Rule: _${selection.game.item.banterRule}_`;

  return [
    '🎰 **J.A.R.V.I.S. ROULETTE TRIPLE-PLAY FOR SAHIL** 🎰',
    '',
    gameLine,
    `🧠 **NICHE AI SPRINT**: ${selection.aiLab.title}\n    Fun Twist: _${selection.aiLab.funTwist}_`,
    `🦾 **HEART PROTOCOL QUEST**: ${selection.ritual.title} (${selection.ritual.duration})\n    Win Condition: _${selection.ritual.winCondition}_`,
    '',
    'No backing out once the Arc Reactor hits 100%. Ready? ⚡',
  ].join('\n');
}
