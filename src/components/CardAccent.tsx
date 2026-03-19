import { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface CardAccentProps {
  color: string;
  title?: string;
  children: ReactNode;
  className?: string;
}

export function CardAccent({ color, title, children, className = '' }: CardAccentProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className={`rounded-xl border border-border bg-surface overflow-hidden ${className}`}
    >
      <div className="h-1" style={{ backgroundColor: color }} />
      <div className="p-5">
        {title && (
          <h3 className="mb-3 text-sm font-bold text-text-primary">{title}</h3>
        )}
        {children}
      </div>
    </motion.div>
  );
}
