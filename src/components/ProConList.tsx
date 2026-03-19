import { CheckCircle2, XCircle } from 'lucide-react';
import { motion } from 'framer-motion';

interface ProConListProps {
  type: 'pro' | 'con';
  items: string[];
}

export function ProConList({ type, items }: ProConListProps) {
  const isPro = type === 'pro';
  const Icon = isPro ? CheckCircle2 : XCircle;
  const color = isPro ? 'text-accent-green' : 'text-accent-red';

  return (
    <ul className="space-y-2.5">
      {items.map((item, i) => (
        <motion.li
          key={i}
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.05, duration: 0.25 }}
          className="flex items-start gap-2.5 text-sm leading-relaxed"
        >
          <Icon className={`${color} mt-0.5 shrink-0`} size={16} />
          <span className="text-text-secondary">{item}</span>
        </motion.li>
      ))}
    </ul>
  );
}
