import { motion } from 'framer-motion';
import { ComparisonTable } from '../components/ComparisonTable';
import { comparisonData } from '../data/tradeoffs';
import { Info } from 'lucide-react';

export default function Slide06Comparison() {
  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-1">
        <p className="text-xs font-bold uppercase tracking-widest text-accent-yellow">
          Análise
        </p>
        <h2 className="text-2xl font-extrabold tracking-tight text-text-primary lg:text-3xl">
          Comparativo Direto
        </h2>
      </motion.div>

      <ComparisonTable data={comparisonData} />

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="flex items-start gap-2 rounded-lg border border-border bg-surface p-3"
      >
        <Info className="mt-0.5 shrink-0 text-text-muted" size={14} />
        <p className="text-xs leading-relaxed text-text-muted">
          * Conversas iniciadas pelo usuário têm janela de 24h gratuita. Custo relevante só
          para templates proativos.
        </p>
      </motion.div>
    </div>
  );
}
