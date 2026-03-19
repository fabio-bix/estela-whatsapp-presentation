import { motion } from 'framer-motion';
import { CardAccent } from '../components/CardAccent';
import { ProConList } from '../components/ProConList';
import { RiskBadge } from '../components/RiskBadge';
import { officialApiPros, officialApiCons } from '../data/tradeoffs';
import { Shield, DollarSign } from 'lucide-react';

export default function Slide03OfficialAPI() {
  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-1">
        <p className="text-xs font-bold uppercase tracking-widest text-accent-blue">
          Opção 1
        </p>
        <h2 className="text-2xl font-extrabold tracking-tight text-text-primary lg:text-3xl">
          <span className="text-accent-blue">API Oficial</span> (Meta Cloud API)
        </h2>
      </motion.div>

      <div className="grid gap-5 lg:grid-cols-2">
        {/* Left column */}
        <div className="space-y-5">
          <CardAccent color="#3b82f6" title="O que é">
            <div className="flex items-start gap-3">
              <Shield className="mt-0.5 shrink-0 text-accent-blue" size={16} />
              <p className="text-sm leading-relaxed text-text-secondary">
                Solução oficial da Meta. Requer verificação do portfólio empresarial, webhooks +
                Graph API. A conta verificada da ArcelorMittal já existe desde junho de 2025.
              </p>
            </div>
          </CardAccent>

          <CardAccent color="#22c55e" title="Vantagens">
            <ProConList type="pro" items={officialApiPros} />
          </CardAccent>
        </div>

        {/* Right column */}
        <div className="space-y-5">
          <CardAccent color="#ef4444" title="Desvantagens">
            <ProConList type="con" items={officialApiCons} />
          </CardAccent>

          <CardAccent color="#22c55e" title="Custo Estimado">
            <div className="flex items-start gap-3">
              <DollarSign className="mt-0.5 shrink-0 text-accent-green" size={16} />
              <p className="text-sm leading-relaxed text-text-secondary">
                Para chatbot interno de baixo volume, conversas iniciadas pelo usuário têm{' '}
                <strong className="text-text-primary">janela gratuita de 24h</strong> — custo
                próximo de zero. Custo relevante só em msgs proativas (templates).
              </p>
            </div>
          </CardAccent>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap gap-2"
          >
            <RiskBadge level="low" label="Risco de ban: Zero" />
            <RiskBadge level="high" label="Complexidade: Alta" />
            <RiskBadge level="low" label="Compliance: Total" />
          </motion.div>
        </div>
      </div>
    </div>
  );
}
