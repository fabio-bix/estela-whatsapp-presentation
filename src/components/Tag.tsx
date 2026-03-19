import { ReactNode } from 'react';

interface TagProps {
  color: 'blue' | 'green' | 'yellow' | 'red' | 'purple' | 'brand';
  children: ReactNode;
}

const colorMap = {
  blue: 'bg-accent-blue/10 text-accent-blue border-accent-blue/20',
  green: 'bg-accent-green/10 text-accent-green border-accent-green/20',
  yellow: 'bg-accent-yellow/10 text-accent-yellow border-accent-yellow/20',
  red: 'bg-accent-red/10 text-accent-red border-accent-red/20',
  purple: 'bg-accent-purple/10 text-accent-purple border-accent-purple/20',
  brand: 'bg-brand/10 text-brand border-brand/20',
};

export function Tag({ color, children }: TagProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium ${colorMap[color]}`}
    >
      {children}
    </span>
  );
}
