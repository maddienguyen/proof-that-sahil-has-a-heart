import { useState } from 'react';
import {
  Briefcase,
  Dices,
  EyeOff,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { getPublicAssetUrl } from './JarBackdrop';

interface TopTelemetryBarProps {
  powerPercent: number;
  loadoutCount: number;
  sfxEnabled: boolean;
  onToggleSfx: () => void;
  onOpenRoulette: () => void;
  onOpenLoadout: () => void;
  onToggleShowcase: () => void;
}

export function TopTelemetryBar({
  powerPercent,
  loadoutCount,
  sfxEnabled,
  onToggleSfx,
  onOpenRoulette,
  onOpenLoadout,
  onToggleShowcase,
}: TopTelemetryBarProps) {
  const [spriteMissing, setSpriteMissing] = useState(false);
  const clampedPower = Math.min(100, Math.max(0, powerPercent));
  const litCells = Math.round(clampedPower / 10);
  const isOverdrive = powerPercent >= 100;

  return (
    <header className="hud-topbar">
      <div className="hud-topbar-inner">
        <div className="brand-cluster">
          <div className="brand-sprite-wrap">
            {spriteMissing ? (
              <svg
                width="24"
                height="24"
                viewBox="0 0 16 16"
                aria-hidden="true"
              >
                <rect x="4" y="2" width="8" height="2" fill="#94a3b8" />
                <rect x="4" y="12" width="8" height="2" fill="#94a3b8" />
                <rect x="2" y="4" width="2" height="8" fill="#94a3b8" />
                <rect x="12" y="4" width="2" height="8" fill="#94a3b8" />
                <rect x="5" y="5" width="6" height="6" fill="#22d3ee" />
                <rect x="7" y="7" width="2" height="2" fill="#ecfeff" />
              </svg>
            ) : (
              <img
                src={getPublicAssetUrl('arc-reactor-sprite.png')}
                alt="Arc Reactor Pixel Emblem"
                className="brand-sprite"
                onError={() => setSpriteMissing(true)}
              />
            )}
          </div>
          <div className="brand-titles">
            <span className="brand-kicker">
              <span className="status-led" />
              J.A.R.V.I.S. // MK-SAHIL HEART HUD
            </span>
            <span className="brand-sub">
              LONG-DISTANCE ANTI-CLICHÉ DEPLOYMENT SYSTEM
            </span>
          </div>
        </div>

        <div
          className="reactor-meter"
          title="Lock in missions, games, and AI labs to power the Arc Reactor"
        >
          <span className="reactor-meter-label">
            {isOverdrive ? 'OVERDRIVE' : 'REACTOR'}
          </span>
          <div className="reactor-cells" aria-hidden="true">
            {Array.from({ length: 10 }, (_, idx) => {
              const lit = idx < litCells;
              return (
                <span
                  key={idx}
                  className={`reactor-cell ${
                    lit ? (isOverdrive ? 'is-overdrive' : 'is-lit') : ''
                  }`}
                />
              );
            })}
          </div>
          <span
            className={`reactor-pct ${isOverdrive ? 'is-overdrive' : ''}`}
          >
            {powerPercent}%
          </span>
        </div>

        <div className="topbar-actions">
          <button
            type="button"
            className="hud-btn"
            onClick={onToggleSfx}
            aria-pressed={sfxEnabled}
            title="Toggle 8-bit Stark HUD sound effects"
          >
            {sfxEnabled ? <Volume2 size={14} /> : <VolumeX size={14} />}
            <span>{sfxEnabled ? 'SFX: ON' : 'SFX: OFF'}</span>
          </button>

          <button
            type="button"
            className="hud-btn hud-btn-gold"
            onClick={onOpenRoulette}
          >
            <Dices size={14} />
            <span>ROULETTE</span>
          </button>

          <button
            type="button"
            className="hud-btn hud-btn-cyan"
            onClick={onOpenLoadout}
          >
            <Briefcase size={14} />
            <span>LOADOUT ({loadoutCount})</span>
          </button>

          <button
            type="button"
            className="hud-btn hud-btn-primary"
            onClick={onToggleShowcase}
            title="Hide HUD chrome to admire the pixelated Proof Sahil Has a Heart jar"
          >
            <EyeOff size={14} />
            <span>HIDE HUD</span>
          </button>
        </div>
      </div>
    </header>
  );
}
