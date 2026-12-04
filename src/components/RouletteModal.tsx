import { useCallback, useEffect, useState } from 'react';
import { Check, Copy, Dices, Lock, X } from 'lucide-react';
import type {
  DatePlanMission,
  LoadoutEntry,
  NicheAiProject,
  RobloxTycoon,
  RouletteSelection,
  SteamGame,
} from '../types';
import { formatRouletteBrief } from '../utils/briefFormatter';
import { copyTextToClipboard } from '../utils/clipboard';
import { starkSfx } from '../utils/sfx';

interface RouletteModalProps {
  isOpen: boolean;
  onClose: () => void;
  steamGames: SteamGame[];
  robloxTycoons: RobloxTycoon[];
  aiProjects: NicheAiProject[];
  datePlans: DatePlanMission[];
  onLockAll: (entries: LoadoutEntry[]) => void;
}

function pickRandom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

export function RouletteModal({
  isOpen,
  onClose,
  steamGames,
  robloxTycoons,
  aiProjects,
  datePlans,
  onLockAll,
}: RouletteModalProps) {
  const [spinning, setSpinning] = useState(false);
  const [selection, setSelection] = useState<RouletteSelection | null>(null);
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'failed'>(
    'idle'
  );
  const [lockedAll, setLockedAll] = useState(false);

  const buildRandomCombo = useCallback((): RouletteSelection => {
    const useRoblox =
      robloxTycoons.length > 0 &&
      (steamGames.length === 0 || Math.random() < 0.34);
    const game: RouletteSelection['game'] = useRoblox
      ? { kind: 'roblox', item: pickRandom(robloxTycoons) }
      : { kind: 'steam', item: pickRandom(steamGames) };

    return {
      game,
      aiLab: pickRandom(aiProjects),
      ritual: pickRandom(datePlans),
      spunAt: Date.now(),
    };
  }, [steamGames, robloxTycoons, aiProjects, datePlans]);

  const spin = useCallback(() => {
    if (
      (steamGames.length === 0 && robloxTycoons.length === 0) ||
      aiProjects.length === 0 ||
      datePlans.length === 0
    ) {
      return;
    }

    setSpinning(true);
    setCopyState('idle');
    setLockedAll(false);

    let tick = 0;
    const intervalId = window.setInterval(() => {
      setSelection(buildRandomCombo());
      starkSfx.rouletteTick(tick);
      tick += 1;
    }, 95);

    window.setTimeout(() => {
      window.clearInterval(intervalId);
      setSelection(buildRandomCombo());
      setSpinning(false);
      starkSfx.rouletteComplete();
    }, 950);
  }, [
    buildRandomCombo,
    steamGames.length,
    robloxTycoons.length,
    aiProjects.length,
    datePlans.length,
  ]);

  useEffect(() => {
    if (isOpen && !selection) {
      spin();
    }
  }, [isOpen, selection, spin]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleLockTriple = () => {
    if (!selection) return;
    const gameEntry: LoadoutEntry =
      selection.game.kind === 'steam'
        ? {
            id: selection.game.item.id,
            category: 'steam',
            title: selection.game.item.title,
            subtitle: `${selection.game.item.playModeLabel} — ${selection.game.item.dateChallenge}`,
            energyPower: selection.game.item.energyPower,
            url: selection.game.item.steamUrl,
          }
        : {
            id: selection.game.item.id,
            category: 'roblox',
            title: selection.game.item.title,
            subtitle: `${selection.game.item.awardBadge} — ${selection.game.item.banterRule}`,
            energyPower: selection.game.item.energyPower,
            url: selection.game.item.robloxUrl,
          };

    const aiEntry: LoadoutEntry = {
      id: selection.aiLab.id,
      category: 'ai-lab',
      title: `${selection.aiLab.code}: ${selection.aiLab.title}`,
      subtitle: `${selection.aiLab.timeEstimate} — ${selection.aiLab.funTwist}`,
      energyPower: selection.aiLab.energyPower,
      url: selection.aiLab.stack[0]?.url,
    };

    const ritualEntry: LoadoutEntry = {
      id: selection.ritual.id,
      category: 'date-plan',
      title: `${selection.ritual.code}: ${selection.ritual.title}`,
      subtitle: `${selection.ritual.duration} — ${selection.ritual.hook}`,
      energyPower: selection.ritual.energyPower,
      url: selection.ritual.tools?.[0]?.url,
    };

    onLockAll([gameEntry, aiEntry, ritualEntry]);
    setLockedAll(true);
    starkSfx.lockIn();
  };

  const handleCopy = async () => {
    if (!selection) return;
    const ok = await copyTextToClipboard(formatRouletteBrief(selection));
    if (ok) {
      setCopyState('copied');
      starkSfx.click();
    } else {
      setCopyState('failed');
    }
    window.setTimeout(() => setCopyState('idle'), 2400);
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="roulette-modal-title"
      onClick={onClose}
    >
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <div className="card-top-row">
          <div>
            <div className="sector-kicker">
              J.A.R.V.I.S. // RANDOMIZED TRIPLE-PLAY
            </div>
            <h2 id="roulette-modal-title" className="sector-title">
              SPIN THE ARC REACTOR ROULETTE
            </h2>
          </div>
          <button
            type="button"
            className="hud-btn"
            onClick={onClose}
            aria-label="Close Roulette"
          >
            <X size={16} />
          </button>
        </div>

        <p className="card-subtitle">
          Can&apos;t pick? J.A.R.V.I.S. pairs one weird game, one easy AI
          mini-build, and one anti-cliché quest for tonight.
        </p>

        {selection && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div className={`roulette-slot ${spinning ? 'is-spinning' : ''}`}>
              <span className="callout-label">
                SLOT 01 //{' '}
                {selection.game.kind === 'steam'
                  ? 'WEIRD FREE STEAM GAME'
                  : '2-PLAYER ROBLOX TYCOON'}
              </span>
              <div className="card-title" style={{ marginTop: 4 }}>
                {selection.game.item.title}
              </div>
              <div className="card-subtitle" style={{ marginTop: 4 }}>
                {selection.game.kind === 'steam'
                  ? `Rule: ${selection.game.item.dateChallenge}`
                  : `Banter Rule: ${selection.game.item.banterRule}`}
              </div>
            </div>

            <div className={`roulette-slot ${spinning ? 'is-spinning' : ''}`}>
              <span
                className="callout-label"
                style={{ color: 'var(--mint-verified)' }}
              >
                SLOT 02 // NICHE AI MINI-BUILD
              </span>
              <div className="card-title" style={{ marginTop: 4 }}>
                {selection.aiLab.code}: {selection.aiLab.title}
              </div>
              <div className="card-subtitle" style={{ marginTop: 4 }}>
                {selection.aiLab.hook}
              </div>
            </div>

            <div className={`roulette-slot ${spinning ? 'is-spinning' : ''}`}>
              <span
                className="callout-label"
                style={{ color: 'var(--gold-bright)' }}
              >
                SLOT 03 // HEART PROTOCOL QUEST
              </span>
              <div className="card-title" style={{ marginTop: 4 }}>
                {selection.ritual.code}: {selection.ritual.title}
              </div>
              <div className="card-subtitle" style={{ marginTop: 4 }}>
                {selection.ritual.hook}
              </div>
            </div>
          </div>
        )}

        <div className="card-footer-actions" style={{ borderTop: 'none' }}>
          <button
            type="button"
            className="hud-btn hud-btn-gold"
            onClick={spin}
            disabled={spinning}
          >
            <Dices size={15} />
            <span>{spinning ? 'CALIBRATING...' : 'RESPIN REACTOR'}</span>
          </button>

          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <button
              type="button"
              className="hud-btn"
              onClick={handleCopy}
              disabled={spinning || !selection}
            >
              {copyState === 'copied' ? <Check size={14} /> : <Copy size={14} />}
              <span>
                {copyState === 'copied'
                  ? 'COPIED!'
                  : copyState === 'failed'
                    ? 'COPY BLOCKED'
                    : 'COPY FOR SAHIL'}
              </span>
            </button>

            <button
              type="button"
              className={`hud-btn ${lockedAll ? 'is-active' : 'hud-btn-cyan'}`}
              onClick={handleLockTriple}
              disabled={spinning || !selection}
            >
              {lockedAll ? <Check size={14} /> : <Lock size={14} />}
              <span>
                {lockedAll ? 'LOCKED INTO LOADOUT' : 'LOCK ALL 3 INTO REACTOR'}
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
