interface RiskBadgeProps {
  level: 'low' | 'mid' | 'high';
  label: string;
}

const levelStyles = {
  low: 'bg-accent-green/10 text-accent-green border-accent-green/20',
  mid: 'bg-accent-yellow/10 text-accent-yellow border-accent-yellow/20',
  high: 'bg-accent-red/10 text-accent-red border-accent-red/20',
};

export function RiskBadge({ level, label }: RiskBadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${levelStyles[level]}`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          level === 'low'
            ? 'bg-accent-green'
            : level === 'mid'
            ? 'bg-accent-yellow'
            : 'bg-accent-red'
        }`}
      />
      {label}
    </span>
  );
}
