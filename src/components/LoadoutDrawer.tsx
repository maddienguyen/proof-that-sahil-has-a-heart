import { useEffect, useState } from 'react';
import { Check, Copy, Trash2, X, Zap } from 'lucide-react';
import type { LoadoutEntry } from '../types';
import { formatMissionBriefForSahil } from '../utils/briefFormatter';
import { copyTextToClipboard } from '../utils/clipboard';
import { starkSfx } from '../utils/sfx';

interface LoadoutDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  loadout: LoadoutEntry[];
  powerPercent: number;
  onRemoveItem: (id: string) => void;
  onClearAll: () => void;
}

export function LoadoutDrawer({
  isOpen,
  onClose,
  loadout,
  powerPercent,
  onRemoveItem,
  onClearAll,
}: LoadoutDrawerProps) {
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'failed'>('idle');

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const formattedBrief = formatMissionBriefForSahil(loadout, powerPercent);

  const handleCopy = async () => {
    const ok = await copyTextToClipboard(formattedBrief);
    if (ok) {
      setCopyState('copied');
      starkSfx.lockIn();
    } else {
      setCopyState('failed');
    }
    window.setTimeout(() => setCopyState('idle'), 2400);
  };

  return (
    <div
      className="drawer-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="loadout-drawer-title"
      onClick={onClose}
    >
      <aside className="drawer-panel" onClick={(e) => e.stopPropagation()}>
        <div className="card-top-row">
          <div>
            <div className="sector-kicker">MISSION LOADOUT MANIFEST</div>
            <h2 id="loadout-drawer-title" className="sector-title" style={{ fontSize: 18 }}>
              ARC REACTOR DEPLOYMENT
            </h2>
          </div>
          <button
            type="button"
            className="hud-btn"
            onClick={onClose}
            aria-label="Close Loadout Drawer"
          >
            <X size={16} />
          </button>
        </div>

        <div className="callout-box">
          <span className="callout-label">
            <Zap size={11} style={{ verticalAlign: 'text-bottom', marginRight: 4 }} />
            CORE OUTPUT: {powerPercent}%{' '}
            {powerPercent >= 100 ? '— OVERDRIVE UNLOCKED!' : '— LOCK IN TO POWER UP'}
          </span>
          {loadout.length === 0
            ? 'No targets locked yet. Hit "LOCK IN" on any mission, Steam anomaly, Roblox tycoon, or AI lab — or spin J.A.R.V.I.S. Roulette!'
            : `${loadout.length} mission target(s) staged and saved automatically in your browser.`}
        </div>

        {loadout.length > 0 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
            {loadout.map((item) => (
              <div key={item.id} className="loadout-item-row">
                <div style={{ minWidth: 0 }}>
                  <div
                    style={{
                      fontFamily: 'var(--font-pixel)',
                      fontSize: 12,
                      color: '#fff',
                    }}
                  >
                    {item.title}
                  </div>
                  <div
                    style={{
                      fontSize: 12,
                      color: 'var(--text-muted)',
                      marginTop: 3,
                    }}
                  >
                    {item.subtitle}
                  </div>
                </div>
                <button
                  type="button"
                  className="hud-btn"
                  onClick={() => onRemoveItem(item.id)}
                  aria-label={`Remove ${item.title}`}
                  style={{ padding: '6px 8px', flexShrink: 0 }}
                >
                  <Trash2 size={13} />
                </button>
              </div>
            ))}
          </div>
        )}

        <div>
          <div
            style={{
              fontFamily: 'var(--font-pixel)',
              fontSize: 10,
              color: 'var(--cyan-reactor)',
              marginBottom: 8,
            }}
          >
            DISCORD / IMESSAGE BRIEFING PREVIEW
          </div>
          <pre className="brief-preview-pre">{formattedBrief}</pre>
        </div>

        <div className="card-footer-actions" style={{ marginTop: 'auto' }}>
          {loadout.length > 0 && (
            <button type="button" className="hud-btn" onClick={onClearAll}>
              <Trash2 size={14} />
              <span>CLEAR ALL</span>
            </button>
          )}
          <button
            type="button"
            className="hud-btn hud-btn-primary"
            onClick={handleCopy}
            style={{ marginLeft: 'auto' }}
          >
            {copyState === 'copied' ? <Check size={14} /> : <Copy size={14} />}
            <span>
              {copyState === 'copied'
                ? 'COPIED TO CLIPBOARD!'
                : copyState === 'failed'
                  ? 'SELECT PREVIEW TO COPY'
                  : 'COPY BRIEF FOR SAHIL'}
            </span>
          </button>
        </div>
      </aside>
    </div>
  );
}
