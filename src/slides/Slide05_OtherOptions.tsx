import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { alternatives } from '../data/tradeoffs';

const badgeColors = {
  good: 'bg-accent-green/10 text-accent-green border-accent-green/20',
  mid: 'bg-accent-yellow/10 text-accent-yellow border-accent-yellow/20',
  bad: 'bg-accent-red/10 text-accent-red border-accent-red/20',
};

export default function Slide05OtherOptions() {
  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-1">
        <p className="text-xs font-bold uppercase tracking-widest text-accent-purple">
          Opções Alternativas
        </p>
        <h2 className="text-2xl font-extrabold tracking-tight text-text-primary lg:text-3xl">
          Outras Opções no Mercado
        </h2>
      </motion.div>

      <div className="grid gap-5 md:grid-cols-2">
        {alternatives.map((alt, i) => (
          <motion.div
            key={alt.title}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="rounded-xl border border-border bg-surface overflow-hidden"
          >
            <div className="h-1" style={{ backgroundColor: alt.color }} />
            <div className="p-5 space-y-3">
              <div className="flex items-start gap-3">
                <span className="text-2xl">{alt.icon}</span>
                <div>
                  <h3 className="text-sm font-bold text-text-primary">{alt.title}</h3>
                  <p className="text-xs text-text-muted">{alt.subtitle}</p>
                </div>
              </div>

              <p className="text-sm leading-relaxed text-text-secondary">
                {alt.description}
              </p>

              <div className="flex items-center gap-3 flex-wrap">
                <div
                  className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold ${badgeColors[alt.badgeType]}`}
                >
                  {alt.badgeText}
                </div>
                {alt.url && (
                  <a
                    href={alt.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[10px] text-text-muted hover:text-brand transition-colors"
                  >
                    <ExternalLink size={10} />
                    Documentação
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
