import { motion } from 'framer-motion';
import {
  MessageSquare,
  Shield,
  Leaf,
  Shuffle,
  BarChart3,
  Target,
  Phone,
  BookOpen,
} from 'lucide-react';

const agendaItems = [
  {
    icon: MessageSquare,
    color: '#3b82f6',
    title: 'Contexto',
    desc: 'O Projeto Estela e o bloqueio atual da WABA',
  },
  {
    icon: Shield,
    color: '#3b82f6',
    title: 'API Oficial Meta',
    desc: 'Cloud API — vantagens, desvantagens e custos',
  },
  {
    icon: Leaf,
    color: '#22c55e',
    title: 'Evolution API',
    desc: 'Solução não oficial — riscos e benefícios',
  },
  {
    icon: Shuffle,
    color: '#a855f7',
    title: 'Alternativas',
    desc: 'WAHA, BSP Oficial, Typebot, Evolution v2 + Cloud API',
  },
  {
    icon: BarChart3,
    color: '#f59e0b',
    title: 'Comparativo',
    desc: 'Tabela lado a lado com todos os critérios',
  },
  {
    icon: Target,
    color: '#3b82f6',
    title: 'Recomendação',
    desc: 'Conclusão e próximos passos concretos',
  },
  {
    icon: Phone,
    color: '#ef4444',
    title: 'Twilio BSP — Deep Dive',
    desc: 'Arquitetura, custos, setup e compliance para a ArcelorMittal',
  },
  {
    icon: BookOpen,
    color: '#7c8cf8',
    title: 'Referências',
    desc: 'Links e documentação de todas as ferramentas',
  },
];

export default function Slide02Agenda() {
  return (
    <div className="flex h-full items-center justify-center">
      <div className="mx-auto max-w-3xl w-full space-y-8">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="space-y-1 text-center"
        >
          <p className="text-xs font-bold uppercase tracking-widest text-brand">
            Agenda
          </p>
          <h2 className="text-2xl font-extrabold tracking-tight text-text-primary lg:text-3xl">
            O que vamos abordar
          </h2>
        </motion.div>

        <div className="space-y-2">
          {agendaItems.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 + i * 0.07, duration: 0.3 }}
              className="flex items-center gap-4 rounded-xl border border-border bg-surface px-5 py-3 transition-colors hover:bg-surface-2"
            >
              <div
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg"
                style={{ backgroundColor: item.color + '15' }}
              >
                <item.icon size={16} style={{ color: item.color }} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-text-primary">{item.title}</p>
                <p className="text-xs text-text-muted truncate">{item.desc}</p>
              </div>
              <span className="text-xs font-bold text-text-muted tabular-nums">
                {String(i + 1).padStart(2, '0')}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
