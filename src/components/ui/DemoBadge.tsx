import './ui.css';

interface DemoBadgeProps {
  label?: string;
  tone?: 'gold' | 'subtle' | 'red';
  className?: string;
}

export function DemoBadge({
  label = 'Demonstrativo',
  tone = 'gold',
  className = '',
}: DemoBadgeProps) {
  return (
    <span className={`demo-badge demo-badge--${tone} ${className}`.trim()}>
      <span className="demo-badge__dot" aria-hidden="true" />
      {label}
    </span>
  );
}
