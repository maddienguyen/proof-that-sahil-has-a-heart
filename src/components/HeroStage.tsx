import {
  ChevronRight,
  Copy,
  Check,
  Dices,
  Eye,
  Flame,
  Gamepad2,
  HeartPulse,
  Cpu,
  Blocks,
} from 'lucide-react';
import type { SectionId } from '../types';
import { getPublicAssetUrl } from './JarBackdrop';

interface HeroStageProps {
  counts: {
    datePlans: number;
    steamGames: number;
    robloxTycoons: number;
    aiProjects: number;
  };
  loadoutCount: number;
  powerPercent: number;
  activeSection: SectionId;
  copiedBrief: boolean;
  onJumpSection: (section: SectionId) => void;
  onOpenRoulette: () => void;
  onOpenLoadout: () => void;
  onCopyBrief: () => void;
  onToggleShowcase: () => void;
}

export function HeroStage({
  counts,
  loadoutCount,
  powerPercent,
  activeSection,
  copiedBrief,
  onJumpSection,
  onOpenRoulette,
  onOpenLoadout,
  onCopyBrief,
  onToggleShowcase,
}: HeroStageProps) {
  const sectors: {
    id: SectionId;
    code: string;
    name: string;
    countLabel: string;
    icon: React.ReactNode;
  }[] = [
    {
      id: 'date-plan',
      code: 'SECTOR 01',
      name: 'HEART PROTOCOL PLAN',
      countLabel: `${counts.datePlans} PHASES`,
      icon: <HeartPulse size={15} />,
    },
    {
      id: 'steam-games',
      code: 'SECTOR 02',
      name: 'WEIRD FREE STEAM',
      countLabel: `${counts.steamGames} TITLES`,
      icon: <Gamepad2 size={15} />,
    },
    {
      id: 'roblox-tycoon',
      code: 'SECTOR 03',
      name: '2P ROBLOX TYCOON',
      countLabel: `${counts.robloxTycoons} PICKS`,
      icon: <Blocks size={15} />,
    },
    {
      id: 'ai-projects',
      code: 'SECTOR 04',
      name: 'NICHE AI CO-BUILDS',
      countLabel: `${counts.aiProjects} LABS`,
      icon: <Cpu size={15} />,
    },
  ];

  return (
    <section className="hero-stage" aria-label="Stark HUD Command Center">
      {/* LEFT STARK WING */}
      <aside className="stark-panel">
        <span className="panel-header-tag">
          <Flame size={12} />
          STARK LABS // ANTI-CLICHÉ BRIEFING
        </span>
        <h1 className="hero-title">
          PROOF <span className="accent-gold">SAHIL</span> HAS A{' '}
          <span className="accent-cyan">HEART</span>
        </h1>
        <p className="hero-lead">
          For a long-distance duo who already beat every normal digital date.
          Zero filler — just bizarre high-rated free Steam co-op, 2-player
          Roblox tycoon chaos, niche AI co-builds, and unhinged Mark I rituals.
        </p>

        <div className="anti-cliche-strip">
          <span className="anti-cliche-strip-title">
            J.A.R.V.I.S. PERMANENTLY BANNED:
          </span>
          <div className="anti-cliche-tags">
            <span className="banned-chip">Teleparty Movies</span>
            <span className="banned-chip">Stardew / Overcooked</span>
            <span className="banned-chip">Paint &amp; Sip</span>
            <span className="banned-chip">Zoom Recipe</span>
          </div>
        </div>

        <div className="hero-cta-stack">
          <button
            type="button"
            className="hud-btn hud-btn-gold"
            onClick={onOpenRoulette}
          >
            <Dices size={15} />
            <span>SPIN J.A.R.V.I.S. DATE ROULETTE</span>
          </button>
          <button
            type="button"
            className="hud-btn hud-btn-cyan"
            onClick={() => onJumpSection('date-plan')}
          >
            <ChevronRight size={15} />
            <span>INITIATE HEART PROTOCOL</span>
          </button>
          <button
            type="button"
            className="hud-btn"
            onClick={onCopyBrief}
          >
            {copiedBrief ? <Check size={15} /> : <Copy size={15} />}
            <span>
              {copiedBrief
                ? 'COPIED MISSION BRIEF!'
                : 'COPY BRIEF FOR SAHIL'}
            </span>
          </button>
        </div>
      </aside>

      {/* CENTER PORTAL — UNOBSTRUCTED ARC REACTOR JAR WINDOW */}
      <div className="hero-center-portal">
        <span className="reticle-corner reticle-tl" />
        <span className="reticle-corner reticle-tr" />
        <span className="reticle-corner reticle-bl" />
        <span className="reticle-corner reticle-br" />

        <div className="portal-top-badge">
          <span className="status-led" />
          <span>SPECIMEN // PROOF SAHIL HAS A HEART</span>
        </div>

        <div className="mobile-jar-frame">
          <img
            src={getPublicAssetUrl('proof-sahil-heart-bg.png')}
            alt="Proof Sahil Has a Heart pixelated Arc Reactor in glass jar"
            className="mobile-jar-img"
          />
        </div>

        <button
          type="button"
          className="portal-bottom-pill"
          onClick={onToggleShowcase}
        >
          <Eye size={13} />
          <span>SHOWCASE JAR FULLSCREEN</span>
        </button>
      </div>

      {/* RIGHT STARK WING */}
      <aside className="stark-panel">
        <span className="panel-header-tag">
          TACTICAL SECTOR MATRIX
        </span>
        <div className="sector-matrix-list">
          {sectors.map((sec) => (
            <button
              key={sec.id}
              type="button"
              onClick={() => onJumpSection(sec.id)}
              className={`sector-matrix-btn ${
                activeSection === sec.id ? 'is-active' : ''
              }`}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span style={{ color: 'var(--cyan-reactor)' }}>{sec.icon}</span>
                <div>
                  <div className="sector-matrix-code">{sec.code}</div>
                  <div className="sector-matrix-name">{sec.name}</div>
                </div>
              </div>
              <span className="sector-matrix-count">{sec.countLabel}</span>
            </button>
          ))}
        </div>

        <div className="brief-telemetry-box">
          <div className="brief-telemetry-row">
            <span>LOCKED-IN TARGETS</span>
            <strong style={{ color: 'var(--cyan-bright)' }}>
              {loadoutCount} ACTIVE
            </strong>
          </div>
          <div className="brief-telemetry-row">
            <span>REACTOR OUTPUT</span>
            <strong
              style={{
                color:
                  powerPercent >= 100
                    ? 'var(--gold-bright)'
                    : 'var(--mint-verified)',
              }}
            >
              {powerPercent}% {powerPercent >= 100 ? 'OVERDRIVE' : 'STABLE'}
            </strong>
          </div>
          <button
            type="button"
            className="hud-btn hud-btn-primary"
            onClick={onOpenLoadout}
            style={{ width: '100%', marginTop: 4 }}
          >
            <span>REVIEW &amp; EXPORT LOADOUT</span>
          </button>
        </div>
      </aside>
    </section>
  );
}
