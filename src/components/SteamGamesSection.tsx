import { useMemo, useState } from 'react';
import { Gamepad2, Monitor, Users } from 'lucide-react';
import type { LoadoutEntry, PlayMode, SteamGame } from '../types';
import {
  ChaosMeter,
  EnergyChip,
  ExternalTargetLink,
  LockInButton,
} from './HudCardChrome';

interface SteamGamesSectionProps {
  games: SteamGame[];
  lockedIds: Set<string>;
  onToggleLock: (entry: LoadoutEntry) => void;
}

type ModeFilter = 'all' | PlayMode;

export function SteamGamesSection({
  games,
  lockedIds,
  onToggleLock,
}: SteamGamesSectionProps) {
  const [modeFilter, setModeFilter] = useState<ModeFilter>('all');
  const [minChaos, setMinChaos] = useState<number>(1);

  const filteredGames = useMemo(() => {
    return games.filter((g) => {
      const modeOk =
        modeFilter === 'all' ||
        g.playMode === modeFilter ||
        (modeFilter !== 'both' && g.playMode === 'both');
      const chaosOk = g.chaosRating >= minChaos;
      return modeOk && chaosOk;
    });
  }, [games, modeFilter, minChaos]);

  return (
    <section
      id="sector-steam-games"
      className="sector-section"
      aria-labelledby="heading-steam-games"
    >
      <div className="sector-header">
        <div>
          <div className="sector-kicker">
            SECTOR 02 // WEIRDEST HIGH-RATED FREE STEAM LAB
          </div>
          <h2 id="heading-steam-games" className="sector-title">
            <Gamepad2
              size={20}
              style={{
                verticalAlign: 'text-bottom',
                marginRight: 8,
                color: 'var(--cyan-reactor)',
              }}
            />
            100% FREE CULT-CLASSIC STEAM ANOMALIES
          </h2>
          <p className="sector-desc">
            Verified free, overwhelmingly/very positive on Steam, and deeply
            unhinged — split between native online co-op and hilarious live
            screenshare co-pilot backseat runs.
          </p>
        </div>

        <div className="filter-bar" role="group" aria-label="Filter Steam games">
          {(
            [
              { id: 'all', label: `ALL (${games.length})` },
              { id: 'online-coop', label: 'ONLINE CO-OP' },
              { id: 'screenshare-copilot', label: 'SCREENSHARE CO-PILOT' },
            ] as { id: ModeFilter; label: string }[]
          ).map((f) => (
            <button
              key={f.id}
              type="button"
              className={`filter-pill ${modeFilter === f.id ? 'is-active' : ''}`}
              onClick={() => setModeFilter(f.id)}
            >
              {f.label}
            </button>
          ))}
          <button
            type="button"
            className={`filter-pill ${minChaos >= 4 ? 'is-active' : ''}`}
            onClick={() => setMinChaos((c) => (c >= 4 ? 1 : 4))}
          >
            CHAOS 4+ ONLY
          </button>
        </div>
      </div>

      <div className="cards-grid-2">
        {filteredGames.map((game) => {
          const isLocked = lockedIds.has(game.id);
          const loadoutEntry: LoadoutEntry = {
            id: game.id,
            category: 'steam',
            title: game.title,
            subtitle: `${game.playModeLabel} (${game.priceNote}) — ${game.dateChallenge}`,
            energyPower: game.energyPower,
            url: game.steamUrl,
          };

          return (
            <article
              key={game.id}
              className={`dossier-card ${isLocked ? 'is-locked' : ''}`}
            >
              <div className="card-top-row">
                <div className="badge-group">
                  <span className="hud-badge badge-mint">{game.priceNote}</span>
                  <span
                    className={`hud-badge ${
                      game.playMode === 'screenshare-copilot'
                        ? 'badge-gold'
                        : 'badge-cyan'
                    }`}
                  >
                    {game.playMode === 'screenshare-copilot' ? (
                      <Monitor size={11} />
                    ) : (
                      <Users size={11} />
                    )}
                    {game.playModeLabel}
                  </span>
                </div>
                <ChaosMeter level={game.chaosRating} />
              </div>

              <div>
                <h3 className="card-title">{game.title}</h3>
                <div
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: 11,
                    color: 'var(--mint-verified)',
                    marginTop: 5,
                  }}
                >
                  ★ {game.ratingSummary} · {game.estimatedSession}
                </div>
              </div>

              <div className="badge-group">
                {game.vibeTags.map((tag) => (
                  <span key={tag} className="hud-badge badge-slate">
                    #{tag}
                  </span>
                ))}
                <EnergyChip power={game.energyPower} />
              </div>

              <div className="callout-box">
                <span className="callout-label">WHY IT&apos;S CERTIFIED WEIRD</span>
                {game.whyWeird}
              </div>

              <div className="callout-box is-gold">
                <span className="callout-label">
                  DATE NIGHT CHAOS CHALLENGE
                </span>
                {game.dateChallenge}
              </div>

              <div className="card-footer-actions">
                <ExternalTargetLink
                  href={game.steamUrl}
                  label="STEAM STORE"
                />
                <LockInButton
                  entry={loadoutEntry}
                  isLocked={isLocked}
                  onToggle={onToggleLock}
                />
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
