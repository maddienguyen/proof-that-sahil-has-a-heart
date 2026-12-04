import { useEffect, useMemo, useState } from 'react';
import {
  Blocks,
  Cpu,
  Eye,
  Gamepad2,
  HeartPulse,
  Layers,
} from 'lucide-react';
import { DATE_PLAN_MISSIONS } from './data/datePlans';
import { STEAM_GAMES } from './data/steamGames';
import { ROBLOX_TYCOONS } from './data/robloxTycoons';
import { NICHE_AI_PROJECTS } from './data/aiProjects';
import type { LoadoutEntry, SectionId } from './types';
import { JarBackdrop } from './components/JarBackdrop';
import { TopTelemetryBar } from './components/TopTelemetryBar';
import { HeroStage } from './components/HeroStage';
import { HeartProtocolSection } from './components/HeartProtocolSection';
import { SteamGamesSection } from './components/SteamGamesSection';
import { RobloxTycoonSection } from './components/RobloxTycoonSection';
import { NicheAiSection } from './components/NicheAiSection';
import { RouletteModal } from './components/RouletteModal';
import { LoadoutDrawer } from './components/LoadoutDrawer';
import { formatMissionBriefForSahil } from './utils/briefFormatter';
import { copyTextToClipboard } from './utils/clipboard';
import { starkSfx } from './utils/sfx';

const STORAGE_KEY = 'sahil-heart-loadout-v1';

export function App() {
  const [loadout, setLoadout] = useState<LoadoutEntry[]>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore storage errors in sandboxed/private browsers
    }
    return [];
  });

  const [activeSection, setActiveSection] = useState<SectionId>('overview');
  const [showcaseMode, setShowcaseMode] = useState(false);
  const [sfxEnabled, setSfxEnabled] = useState(false);
  const [rouletteOpen, setRouletteOpen] = useState(false);
  const [loadoutOpen, setLoadoutOpen] = useState(false);
  const [copiedBrief, setCopiedBrief] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(loadout));
    } catch {
      // Ignore storage write failures
    }
  }, [loadout]);

  const lockedIds = useMemo(
    () => new Set(loadout.map((entry) => entry.id)),
    [loadout]
  );

  const powerPercent = useMemo(
    () => loadout.reduce((sum, item) => sum + item.energyPower, 0),
    [loadout]
  );

  const handleToggleLock = (entry: LoadoutEntry) => {
    setLoadout((prev) => {
      const exists = prev.some((item) => item.id === entry.id);
      if (exists) {
        starkSfx.unlock();
        return prev.filter((item) => item.id !== entry.id);
      }
      starkSfx.lockIn();
      return [...prev, entry];
    });
  };

  const handleLockMultiple = (entries: LoadoutEntry[]) => {
    setLoadout((prev) => {
      const existingIds = new Set(prev.map((e) => e.id));
      const additions = entries.filter((e) => !existingIds.has(e.id));
      return [...prev, ...additions];
    });
  };

  const handleRemoveItem = (id: string) => {
    starkSfx.unlock();
    setLoadout((prev) => prev.filter((item) => item.id !== id));
  };

  const handleClearAll = () => {
    starkSfx.unlock();
    setLoadout([]);
  };

  const handleToggleSfx = () => {
    setSfxEnabled((prev) => {
      const next = !prev;
      starkSfx.enabled = next;
      if (next) starkSfx.lockIn();
      return next;
    });
  };

  const handleToggleShowcase = () => {
    setShowcaseMode((prev) => {
      const next = !prev;
      starkSfx.toggleHud(next);
      return next;
    });
  };

  const handleCopyBrief = async () => {
    const text = formatMissionBriefForSahil(loadout, powerPercent);
    const ok = await copyTextToClipboard(text);
    if (ok) {
      setCopiedBrief(true);
      starkSfx.lockIn();
      window.setTimeout(() => setCopiedBrief(false), 2400);
    } else {
      setLoadoutOpen(true);
    }
  };

  const handleJumpSection = (section: SectionId) => {
    starkSfx.click();
    setActiveSection(section);
    const idMap: Record<SectionId, string> = {
      overview: 'sector-dock-anchor',
      'date-plan': 'sector-date-plan',
      'steam-games': 'sector-steam-games',
      'roblox-tycoon': 'sector-roblox-tycoon',
      'ai-projects': 'sector-ai-projects',
    };

    window.requestAnimationFrame(() => {
      const el = document.getElementById(idMap[section]);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  };

  const dockTabs: {
    id: SectionId;
    label: string;
    count: number;
    icon: React.ReactNode;
  }[] = [
    {
      id: 'overview',
      label: 'ALL SECTORS',
      count:
        DATE_PLAN_MISSIONS.length +
        STEAM_GAMES.length +
        ROBLOX_TYCOONS.length +
        NICHE_AI_PROJECTS.length,
      icon: <Layers size={14} />,
    },
    {
      id: 'date-plan',
      label: '01 HEART PROTOCOL',
      count: DATE_PLAN_MISSIONS.length,
      icon: <HeartPulse size={14} />,
    },
    {
      id: 'steam-games',
      label: '02 WEIRD STEAM',
      count: STEAM_GAMES.length,
      icon: <Gamepad2 size={14} />,
    },
    {
      id: 'roblox-tycoon',
      label: '03 ROBLOX TYCOON',
      count: ROBLOX_TYCOONS.length,
      icon: <Blocks size={14} />,
    },
    {
      id: 'ai-projects',
      label: '04 NICHE AI LABS',
      count: NICHE_AI_PROJECTS.length,
      icon: <Cpu size={14} />,
    },
  ];

  const showAll = activeSection === 'overview';

  return (
    <>
      <JarBackdrop powerPercent={powerPercent} showcaseMode={showcaseMode} />

      {showcaseMode && (
        <>
          <button
            type="button"
            className="showcase-restore-float"
            onClick={handleToggleShowcase}
          >
            <Eye size={14} />
            <span>RESTORE STARK HUD</span>
          </button>
          <div className="showcase-caption-float">
            SPECIMEN: PROOF SAHIL HAS A HEART // MARK I PIXEL REACTOR
          </div>
        </>
      )}

      <div className={`hud-shell ${showcaseMode ? 'is-showcase' : ''}`}>
        <div className="hud-chrome">
          <TopTelemetryBar
            powerPercent={powerPercent}
            loadoutCount={loadout.length}
            sfxEnabled={sfxEnabled}
            onToggleSfx={handleToggleSfx}
            onOpenRoulette={() => {
              starkSfx.click();
              setRouletteOpen(true);
            }}
            onOpenLoadout={() => {
              starkSfx.click();
              setLoadoutOpen(true);
            }}
            onToggleShowcase={handleToggleShowcase}
          />

          <main>
            <HeroStage
              counts={{
                datePlans: DATE_PLAN_MISSIONS.length,
                steamGames: STEAM_GAMES.length,
                robloxTycoons: ROBLOX_TYCOONS.length,
                aiProjects: NICHE_AI_PROJECTS.length,
              }}
              loadoutCount={loadout.length}
              powerPercent={powerPercent}
              activeSection={activeSection}
              copiedBrief={copiedBrief}
              onJumpSection={handleJumpSection}
              onOpenRoulette={() => {
                starkSfx.click();
                setRouletteOpen(true);
              }}
              onOpenLoadout={() => {
                starkSfx.click();
                setLoadoutOpen(true);
              }}
              onCopyBrief={handleCopyBrief}
              onToggleShowcase={handleToggleShowcase}
            />

            <div className="main-workspace">
              <nav
                id="sector-dock-anchor"
                className="sector-dock"
                aria-label="Mission Sectors"
              >
                {dockTabs.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    className={`dock-tab ${
                      activeSection === tab.id ? 'is-active' : ''
                    }`}
                    onClick={() => handleJumpSection(tab.id)}
                  >
                    {tab.icon}
                    <span>{tab.label}</span>
                    <span className="dock-tab-count">{tab.count}</span>
                  </button>
                ))}
              </nav>

              {(showAll || activeSection === 'date-plan') && (
                <HeartProtocolSection
                  missions={DATE_PLAN_MISSIONS}
                  lockedIds={lockedIds}
                  onToggleLock={handleToggleLock}
                />
              )}

              {(showAll || activeSection === 'steam-games') && (
                <SteamGamesSection
                  games={STEAM_GAMES}
                  lockedIds={lockedIds}
                  onToggleLock={handleToggleLock}
                />
              )}

              {(showAll || activeSection === 'roblox-tycoon') && (
                <RobloxTycoonSection
                  tycoons={ROBLOX_TYCOONS}
                  lockedIds={lockedIds}
                  onToggleLock={handleToggleLock}
                />
              )}

              {(showAll || activeSection === 'ai-projects') && (
                <NicheAiSection
                  projects={NICHE_AI_PROJECTS}
                  lockedIds={lockedIds}
                  onToggleLock={handleToggleLock}
                />
              )}
            </div>
          </main>

          <footer className="hud-footer">
            <span>
              STARK INDUSTRIES // PROOF SAHIL HAS A HEART — LONG-DISTANCE TACTICAL HUD
            </span>
            <span>
              ZERO CLICHÉS · 100% VERIFIED FREE STEAM, 2P ROBLOX &amp; NICHE AI LABS
            </span>
          </footer>
        </div>
      </div>

      <RouletteModal
        isOpen={rouletteOpen}
        onClose={() => setRouletteOpen(false)}
        steamGames={STEAM_GAMES}
        robloxTycoons={ROBLOX_TYCOONS}
        aiProjects={NICHE_AI_PROJECTS}
        datePlans={DATE_PLAN_MISSIONS}
        onLockAll={handleLockMultiple}
      />

      <LoadoutDrawer
        isOpen={loadoutOpen}
        onClose={() => setLoadoutOpen(false)}
        loadout={loadout}
        powerPercent={powerPercent}
        onRemoveItem={handleRemoveItem}
        onClearAll={handleClearAll}
      />
    </>
  );
}

export default App;
