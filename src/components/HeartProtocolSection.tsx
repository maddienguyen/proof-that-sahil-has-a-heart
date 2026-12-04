import { useMemo, useState } from 'react';
import { HeartPulse, Trophy } from 'lucide-react';
import type { DatePlanMission, LoadoutEntry } from '../types';
import {
  EnergyChip,
  ExternalTargetLink,
  LockInButton,
} from './HudCardChrome';

interface HeartProtocolSectionProps {
  missions: DatePlanMission[];
  lockedIds: Set<string>;
  onToggleLock: (entry: LoadoutEntry) => void;
}

const PHASE_FILTERS = [
  { id: 'ALL', label: 'ALL PHASES' },
  { id: 'PHASE 01', label: '01 RECON' },
  { id: 'PHASE 02', label: '02 DIGS' },
  { id: 'PHASE 03', label: '03 CHAOS' },
  { id: 'PHASE 04', label: '04+ HYBRID' },
];

export function HeartProtocolSection({
  missions,
  lockedIds,
  onToggleLock,
}: HeartProtocolSectionProps) {
  const [phaseFilter, setPhaseFilter] = useState<string>('ALL');

  const filteredMissions = useMemo(() => {
    if (phaseFilter === 'ALL') return missions;
    return missions.filter((m) => m.phase.startsWith(phaseFilter));
  }, [missions, phaseFilter]);

  return (
    <section
      id="sector-date-plan"
      className="sector-section"
      aria-labelledby="heading-date-plan"
    >
      <div className="sector-header is-crimson">
        <div>
          <div className="sector-kicker">
            SECTOR 01 // THE HEART PROTOCOL DATE PLAN
          </div>
          <h2 id="heading-date-plan" className="sector-title">
            <HeartPulse
              size={20}
              style={{
                verticalAlign: 'text-bottom',
                marginRight: 8,
                color: 'var(--crimson-bright)',
              }}
            />
            10 FAST-START ANTI-CLICHÉ DATE QUESTS
          </h2>
          <p className="sector-desc">
            Zero boring Zoom routines — pick any 45-minute quest, follow three
            quick steps, and start playing in under five minutes.
          </p>
        </div>
        <div
          className="filter-bar"
          role="group"
          aria-label="Filter Heart Protocol phases"
        >
          {PHASE_FILTERS.map((pf) => (
            <button
              key={pf.id}
              type="button"
              className={`filter-pill ${phaseFilter === pf.id ? 'is-active' : ''}`}
              onClick={() => setPhaseFilter(pf.id)}
            >
              {pf.label}
            </button>
          ))}
        </div>
      </div>

      <div className="cards-grid-2">
        {filteredMissions.map((mission) => {
          const isLocked = lockedIds.has(mission.id);
          const loadoutEntry: LoadoutEntry = {
            id: mission.id,
            category: 'date-plan',
            title: `${mission.code}: ${mission.title}`,
            subtitle: `${mission.duration} — ${mission.hook}`,
            energyPower: mission.energyPower,
            url: mission.tools?.[0]?.url,
          };

          return (
            <article
              key={mission.id}
              className={`dossier-card ${isLocked ? 'is-locked' : ''}`}
            >
              <div className="card-top-row">
                <div className="badge-group">
                  <span className="hud-badge badge-gold">{mission.code}</span>
                  <span className="hud-badge badge-slate">{mission.phase}</span>
                  <span className="hud-badge badge-slate">
                    {mission.duration}
                  </span>
                </div>
                <EnergyChip power={mission.energyPower} />
              </div>

              <div>
                <h3 className="card-title">{mission.title}</h3>
                <p className="card-subtitle" style={{ marginTop: 4 }}>
                  {mission.hook}
                </p>
              </div>

              <ol className="steps-list">
                {mission.steps.map((step, i) => (
                  <li key={i}>{step}</li>
                ))}
              </ol>

              <div className="callout-box is-gold">
                <span className="callout-label">
                  <Trophy
                    size={11}
                    style={{ verticalAlign: 'text-bottom', marginRight: 5 }}
                  />
                  WIN CONDITION
                </span>
                {mission.winCondition}
              </div>

              {mission.tools && mission.tools.length > 0 && (
                <div className="stack-chips">
                  {mission.tools.map((t) => (
                    <ExternalTargetLink
                      key={t.url}
                      href={t.url}
                      label={t.label}
                    />
                  ))}
                </div>
              )}

              <div className="card-footer-actions">
                <span className="card-meta-note">READY IN &lt; 5 MIN</span>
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
