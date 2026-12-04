import { useMemo, useState } from 'react';
import { Cpu, ExternalLink, FlaskConical } from 'lucide-react';
import type { LoadoutEntry, NicheAiProject } from '../types';
import { EnergyChip, LockInButton } from './HudCardChrome';

interface NicheAiSectionProps {
  projects: NicheAiProject[];
  lockedIds: Set<string>;
  onToggleLock: (entry: LoadoutEntry) => void;
}

export function NicheAiSection({
  projects,
  lockedIds,
  onToggleLock,
}: NicheAiSectionProps) {
  const [difficultyFilter, setDifficultyFilter] = useState<string>('ALL');

  const difficulties = ['ALL', 'Plug & Play', 'Weekend Hack', 'Unhinged Lab'];

  const filtered = useMemo(() => {
    if (difficultyFilter === 'ALL') return projects;
    return projects.filter((p) => p.difficulty === difficultyFilter);
  }, [projects, difficultyFilter]);

  return (
    <section
      id="sector-ai-projects"
      className="sector-section"
      aria-labelledby="heading-ai-projects"
    >
      <div className="sector-header is-mint">
        <div>
          <div className="sector-kicker">
            SECTOR 04 // STARK R&amp;D — SUPER NICHE AI CO-BUILDS
          </div>
          <h2 id="heading-ai-projects" className="sector-title">
            <Cpu
              size={20}
              style={{
                verticalAlign: 'text-bottom',
                marginRight: 8,
                color: 'var(--mint-verified)',
              }}
            />
            WEIRDLY DELIGHTFUL 2-PERSON AI EXPERIMENTS
          </h2>
          <p className="sector-desc">
            Zero generic chatbots or PDF wrappers. Build cursed audio duets,
            latent-space love decoders, custom J.A.R.V.I.S. co-pilots, and
            inside-joke engines with real open-source stacks.
          </p>
        </div>

        <div className="filter-bar" role="group" aria-label="Filter AI labs">
          {difficulties.map((diff) => (
            <button
              key={diff}
              type="button"
              className={`filter-pill ${
                difficultyFilter === diff ? 'is-active' : ''
              }`}
              onClick={() => setDifficultyFilter(diff)}
            >
              {diff.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      <div className="cards-grid-2">
        {filtered.map((proj) => {
          const isLocked = lockedIds.has(proj.id);
          const loadoutEntry: LoadoutEntry = {
            id: proj.id,
            category: 'ai-lab',
            title: `${proj.code}: ${proj.title}`,
            subtitle: `${proj.timeEstimate} (${proj.difficulty}) — Artifact: ${proj.outputArtifact}`,
            energyPower: proj.energyPower,
            url: proj.stack[0]?.url,
          };

          return (
            <article
              key={proj.id}
              className={`dossier-card ${isLocked ? 'is-locked' : ''}`}
            >
              <div className="card-top-row">
                <div className="badge-group">
                  <span className="hud-badge badge-mint">{proj.code}</span>
                  <span className="hud-badge badge-cyan">{proj.category}</span>
                  <span className="hud-badge badge-gold">
                    {proj.difficulty}
                  </span>
                </div>
                <EnergyChip power={proj.energyPower} />
              </div>

              <div>
                <h3 className="card-title">{proj.title}</h3>
                <p className="card-subtitle" style={{ marginTop: 4 }}>
                  {proj.hook}
                </p>
              </div>

              <div className="stack-chips">
                {proj.stack.map((tool) => (
                  <a
                    key={tool.url + tool.name}
                    href={tool.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="stack-link"
                  >
                    <span>{tool.name}</span>
                    <ExternalLink size={11} />
                  </a>
                ))}
              </div>

              <div className="role-split-grid">
                <div className="role-box">
                  <span className="role-box-label">PARTNER A ROLE</span>
                  {proj.p1Role}
                </div>
                <div className="role-box is-sahil">
                  <span className="role-box-label">SAHIL ROLE</span>
                  {proj.p2Role}
                </div>
              </div>

              <div className="callout-box is-crimson">
                <span className="callout-label">
                  <FlaskConical
                    size={11}
                    style={{ verticalAlign: 'text-bottom', marginRight: 5 }}
                  />
                  CHAOS MODE ESCALATION
                </span>
                {proj.chaosMode}
              </div>

              <div className="callout-box">
                <span className="callout-label">ARTIFACT GENERATED</span>
                {proj.outputArtifact}
              </div>

              <div className="card-footer-actions">
                <span className="card-meta-note">
                  EST. SPRINT: {proj.timeEstimate}
                </span>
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
