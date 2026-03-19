import { motion } from 'framer-motion';
import { CardAccent } from '../components/CardAccent';
import { ProConList } from '../components/ProConList';
import { RiskBadge } from '../components/RiskBadge';
import { evolutionPros, evolutionCons } from '../data/tradeoffs';
import { Leaf, AlertTriangle } from 'lucide-react';

export default function Slide04EvolutionAPI() {
  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-1">
        <p className="text-xs font-bold uppercase tracking-widest text-accent-green">
          Opção 2
        </p>
        <h2 className="text-2xl font-extrabold tracking-tight text-text-primary lg:text-3xl">
          <span className="text-accent-green">Evolution API</span> (Não Oficial / Open Source)
        </h2>
      </motion.div>

      <div className="grid gap-5 lg:grid-cols-2">
        {/* Left column */}
        <div className="space-y-5">
          <CardAccent color="#22c55e" title="O que é">
            <div className="flex items-start gap-3">
              <Leaf className="mt-0.5 shrink-0 text-accent-green" size={16} />
              <p className="text-sm leading-relaxed text-text-secondary">
                Open source baseada em Baileys, simula WhatsApp Web via QR Code. Auto-hospedada
                em Docker, gratuita. Já utilizada pela equipe BIX em projetos anteriores.
              </p>
            </div>
          </CardAccent>

          <CardAccent color="#22c55e" title="Vantagens">
            <ProConList type="pro" items={evolutionPros} />
          </CardAccent>
        </div>

        {/* Right column */}
        <div className="space-y-5">
          <CardAccent color="#ef4444" title="Desvantagens (críticas para este projeto)">
            <ProConList type="con" items={evolutionCons} />
          </CardAccent>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap gap-2"
          >
            <RiskBadge level="high" label="Risco de ban: Alto" />
            <RiskBadge level="low" label="Complexidade: Baixa" />
            <RiskBadge level="high" label="Compliance: Nenhum" />
          </motion.div>
        </div>
      </div>

      {/* Bottom alert */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="flex items-start gap-3 rounded-xl border border-accent-red/20 bg-accent-red/5 p-4"
      >
        <AlertTriangle className="mt-0.5 shrink-0 text-accent-red" size={18} />
        <p className="text-sm leading-relaxed text-text-secondary">
          <strong className="text-accent-red">Atenção:</strong> A ArcelorMittal é uma
          multinacional com requisitos de governança e auditoria. API não oficial representa
          risco de negócio — o número pode ser banido a qualquer momento, derrubando o serviço.
        </p>
      </motion.div>
    </div>
  );
}
