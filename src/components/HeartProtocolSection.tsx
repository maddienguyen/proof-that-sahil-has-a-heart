import { useMemo, useState } from 'react';
import { ChevronDown, ChevronUp, HeartPulse, Sparkles } from 'lucide-react';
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
  { id: 'PHASE 02', label: '02 ARCHIVES' },
  { id: 'PHASE 03', label: '03 PERFORMANCE' },
  { id: 'PHASE 04', label: '04+ HYBRID ARCS' },
];

export function HeartProtocolSection({
  missions,
  lockedIds,
  onToggleLock,
}: HeartProtocolSectionProps) {
  const [phaseFilter, setPhaseFilter] = useState<string>('ALL');
  const [expandedIds, setExpandedIds] = useState<Set<string>>(
    () => new Set(missions.slice(0, 2).map((m) => m.id))
  );

  const filteredMissions = useMemo(() => {
    if (phaseFilter === 'ALL') return missions;
    return missions.filter((m) => m.phase.startsWith(phaseFilter));
  }, [missions, phaseFilter]);

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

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
            ANTI-CLICHÉ IRON MAN DATE MISSIONS
          </h2>
          <p className="sector-desc">
            Engineered as an escalating Tony Stark workshop sequence — asymmetric
            two-player roles, live artifacts, and zero tired long-distance tropes.
          </p>
        </div>
        <div className="filter-bar" role="group" aria-label="Filter Heart Protocol phases">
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
          const isExpanded = expandedIds.has(mission.id);
          const loadoutEntry: LoadoutEntry = {
            id: mission.id,
            category: 'date-plan',
            title: `${mission.code}: ${mission.title}`,
            subtitle: `${mission.duration} — ${mission.tagline}`,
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
                  {mission.tagline}
                </p>
              </div>

              <div className="callout-box is-crimson">
                <span className="callout-label">ANTI-CLICHÉ OVERRIDE</span>
                {mission.antiClicheNote}
              </div>

              <div className="role-split-grid">
                <div className="role-box">
                  <span className="role-box-label">PARTNER A // ARCHITECT</span>
                  {mission.p1Role}
                </div>
                <div className="role-box is-sahil">
                  <span className="role-box-label">PARTNER B // SAHIL</span>
                  {mission.p2Role}
                </div>
              </div>

              <div className="callout-box">
                <span className="callout-label">
                  <Sparkles
                    size={11}
                    style={{ verticalAlign: 'text-bottom', marginRight: 5 }}
                  />
                  J.A.R.V.I.S. VOICE OPENER
                </span>
                <em>&ldquo;{mission.jarvisPrompt}&rdquo;</em>
              </div>

              {isExpanded && (
                <div>
                  <div
                    style={{
                      fontFamily: 'var(--font-pixel)',
                      fontSize: 10,
                      color: 'var(--cyan-reactor)',
                      marginBottom: 8,
                    }}
                  >
                    MISSION EXECUTION SEQUENCE
                  </div>
                  <ol className="steps-list">
                    {mission.steps.map((step, i) => (
                      <li key={i}>{step}</li>
                    ))}
                  </ol>
                </div>
              )}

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
                <button
                  type="button"
                  className="hud-btn"
                  onClick={() => toggleExpand(mission.id)}
                >
                  {isExpanded ? (
                    <>
                      <ChevronUp size={14} />
                      <span>HIDE STEPS</span>
                    </>
                  ) : (
                    <>
                      <ChevronDown size={14} />
                      <span>RUNBOOK ({mission.steps.length})</span>
                    </>
                  )}
                </button>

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
