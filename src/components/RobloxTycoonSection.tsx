import { Blocks, Crown } from 'lucide-react';
import type { LoadoutEntry, RobloxTycoon } from '../types';
import {
  ChaosMeter,
  EnergyChip,
  ExternalTargetLink,
  LockInButton,
} from './HudCardChrome';

interface RobloxTycoonSectionProps {
  tycoons: RobloxTycoon[];
  lockedIds: Set<string>;
  onToggleLock: (entry: LoadoutEntry) => void;
}

export function RobloxTycoonSection({
  tycoons,
  lockedIds,
  onToggleLock,
}: RobloxTycoonSectionProps) {
  const champion = tycoons.find((t) => t.rank === 'champion') ?? tycoons[0];
  const runnerUps = tycoons.filter((t) => t.id !== champion?.id);

  const renderTycoonCard = (tycoon: RobloxTycoon, isHeroChampion: boolean) => {
    const isLocked = lockedIds.has(tycoon.id);
    const loadoutEntry: LoadoutEntry = {
      id: tycoon.id,
      category: 'roblox',
      title: tycoon.title,
      subtitle: `${tycoon.awardBadge} — ${tycoon.banterRule}`,
      energyPower: tycoon.energyPower,
      url: tycoon.robloxUrl,
    };

    return (
      <article
        key={tycoon.id}
        className={`dossier-card ${isHeroChampion ? 'is-champion' : ''} ${
          isLocked ? 'is-locked' : ''
        }`}
        style={isHeroChampion ? { marginBottom: 20 } : undefined}
      >
        <div className="card-top-row">
          <div className="badge-group">
            <span
              className={`hud-badge ${
                isHeroChampion ? 'badge-gold' : 'badge-cyan'
              }`}
            >
              {isHeroChampion && <Crown size={12} />}
              {tycoon.awardBadge}
            </span>
            <span className="hud-badge badge-slate">{tycoon.creator}</span>
            <EnergyChip power={tycoon.energyPower} />
          </div>
          <ChaosMeter level={tycoon.chaosRating} />
        </div>

        <div>
          <h3
            className="card-title"
            style={isHeroChampion ? { fontSize: 20 } : undefined}
          >
            {tycoon.title}
          </h3>
          <div
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 11.5,
              color: 'var(--gold-bright)',
              marginTop: 5,
            }}
          >
            {tycoon.statsLabel}
          </div>
        </div>

        <p className="card-subtitle">{tycoon.whyTwoPlayerGreat}</p>

        <div className="role-split-grid">
          <div className="role-box">
            <span className="role-box-label">PLAYER 1 // ARCHITECT</span>
            {tycoon.p1Role}
          </div>
          <div className="role-box is-sahil">
            <span className="role-box-label">PLAYER 2 // SAHIL</span>
            {tycoon.p2Role}
          </div>
        </div>

        <div className="callout-box is-gold">
          <span className="callout-label">DATE NIGHT BANTER RULE</span>
          {tycoon.banterRule}
        </div>

        <div className="card-footer-actions">
          <ExternalTargetLink
            href={tycoon.robloxUrl}
            label={
              tycoon.isSearchFallbackUrl ? 'FIND ON ROBLOX' : 'LAUNCH ROBLOX'
            }
            variant={isHeroChampion ? 'gold' : 'default'}
          />
          <LockInButton
            entry={loadoutEntry}
            isLocked={isLocked}
            onToggle={onToggleLock}
          />
        </div>
      </article>
    );
  };

  return (
    <section
      id="sector-roblox-tycoon"
      className="sector-section"
      aria-labelledby="heading-roblox-tycoon"
    >
      <div className="sector-header is-gold">
        <div>
          <div className="sector-kicker">
            SECTOR 03 // 2-PLAYER ROBLOX TYCOON HQ
          </div>
          <h2 id="heading-roblox-tycoon" className="sector-title">
            <Blocks
              size={20}
              style={{
                verticalAlign: 'text-bottom',
                marginRight: 8,
                color: 'var(--gold-bright)',
              }}
            />
            CHAMPION 2-PLAYER TYCOON + CURATED RUNNER-UPS
          </h2>
          <p className="sector-desc">
            Real joint-base 2-player tycoons built for live role division,
            accidental laser-door betrayal, and competitive dropper optimization.
          </p>
        </div>
        <span className="hud-badge badge-gold">
          1 CHAMPION + {runnerUps.length} RUNNER-UPS
        </span>
      </div>

      {champion && renderTycoonCard(champion, true)}

      {runnerUps.length > 0 && (
        <div className="cards-grid-2">
          {runnerUps.map((tycoon) => renderTycoonCard(tycoon, false))}
        </div>
      )}
    </section>
  );
}
