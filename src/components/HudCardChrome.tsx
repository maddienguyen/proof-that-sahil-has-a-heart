import { Check, ExternalLink, Lock, Zap } from 'lucide-react';
import type { LoadoutEntry } from '../types';

interface ChaosMeterProps {
  level: 1 | 2 | 3 | 4 | 5;
  label?: string;
}

export function ChaosMeter({ level, label = 'CHAOS' }: ChaosMeterProps) {
  return (
    <div className="chaos-meter" aria-label={`${label} level ${level} of 5`}>
      <span>{label}</span>
      {[1, 2, 3, 4, 5].map((pip) => (
        <span
          key={pip}
          className={`chaos-pip ${pip <= level ? 'is-on' : ''}`}
        />
      ))}
    </div>
  );
}

interface LockInButtonProps {
  entry: LoadoutEntry;
  isLocked: boolean;
  onToggle: (entry: LoadoutEntry) => void;
}

export function LockInButton({ entry, isLocked, onToggle }: LockInButtonProps) {
  return (
    <button
      type="button"
      onClick={() => onToggle(entry)}
      className={`hud-btn ${isLocked ? 'is-active' : 'hud-btn-cyan'}`}
      aria-pressed={isLocked}
    >
      {isLocked ? <Check size={14} /> : <Lock size={14} />}
      <span>{isLocked ? 'LOCKED IN' : `LOCK IN (+${entry.energyPower}%)`}</span>
    </button>
  );
}

interface EnergyChipProps {
  power: number;
}

export function EnergyChip({ power }: EnergyChipProps) {
  return (
    <span className="hud-badge badge-cyan">
      <Zap size={12} />+{power}% CORE
    </span>
  );
}

interface ExternalTargetLinkProps {
  href: string;
  label: string;
  variant?: 'default' | 'gold';
}

export function ExternalTargetLink({
  href,
  label,
  variant = 'default',
}: ExternalTargetLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`hud-btn ${variant === 'gold' ? 'hud-btn-gold' : ''}`}
    >
      <span>{label}</span>
      <ExternalLink size={13} />
    </a>
  );
}
