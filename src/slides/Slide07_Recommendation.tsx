import { motion } from 'framer-motion';
import { CardAccent } from '../components/CardAccent';
import { Trophy, Medal, ShieldX, Building2, Zap, Wrench, MessageCircle } from 'lucide-react';

export default function Slide07Recommendation() {
  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-1">
        <p className="text-xs font-bold uppercase tracking-widest text-accent-blue">
          Conclusão
        </p>
        <h2 className="text-2xl font-extrabold tracking-tight text-text-primary lg:text-3xl">
          Recomendação e Próximos Passos
        </h2>
      </motion.div>

      {/* Main recommendations */}
      <div className="grid gap-5 md:grid-cols-2">
        <CardAccent color="#3b82f6">
          <div className="flex items-center gap-2 mb-3">
            <Trophy className="text-accent-blue" size={18} />
            <h3 className="text-sm font-bold text-text-primary">
              Recomendação Principal
            </h3>
          </div>
          <p className="text-sm leading-relaxed text-text-secondary mb-4">
            <strong className="text-accent-blue">Continuar com a API Oficial da Meta.</strong>{' '}
            A ArcelorMittal já possui portfólio empresarial verificado — o passo mais difícil
            e moroso já foi concluído. Para um chatbot corporativo interno com requisitos de
            compliance e governança, a via oficial é a única que oferece garantias reais.
          </p>
          <ul className="space-y-2">
            {[
              'Portfólio já verificado desde junho/2025',
              'API Manager da MS já pronto',
              'Zero risco de ban ou interrupção',
              'Compliance total com LGPD e auditoria',
            ].map((item, i) => (
              <li key={i} className="flex items-center gap-2 text-xs text-text-secondary">
                <div className="h-1 w-1 rounded-full bg-accent-blue" />
                {item}
              </li>
            ))}
          </ul>
        </CardAccent>

        <CardAccent color="#f59e0b">
          <div className="flex items-center gap-2 mb-3">
            <Medal className="text-accent-yellow" size={18} />
            <h3 className="text-sm font-bold text-text-primary">
              Alternativa se o desbloqueio falhar
            </h3>
          </div>
          <p className="text-sm leading-relaxed text-text-secondary mb-4">
            <strong className="text-accent-yellow">BSP Oficial (Twilio / 360dialog).</strong>{' '}
            Parceiros oficiais da Meta que já possuem conta verificada e ativa.
          </p>
          <ul className="space-y-2">
            {[
              'Conta BSP já verificada e ativa',
              'Setup em dias, não semanas',
              'SLA de suporte garantido',
              'Contorna o bloqueio atual imediatamente',
            ].map((item, i) => (
              <li key={i} className="flex items-center gap-2 text-xs text-text-secondary">
                <div className="h-1 w-1 rounded-full bg-accent-yellow" />
                {item}
              </li>
            ))}
          </ul>
        </CardAccent>
      </div>

      {/* Why NOT Evolution */}
      <CardAccent color="#ef4444" title="Por que NÃO usar Evolution API">
        <div className="grid gap-4 md:grid-cols-3">
          {[
            {
              icon: Building2,
              title: 'Governança Corporativa',
              desc: 'Viola ToS da Meta, incompatível com compliance de multinacional.',
            },
            {
              icon: Zap,
              title: 'Estabilidade do Serviço',
              desc: 'Risco real de ban sem aviso. Issues reportadas de ban em 1-2 dias.',
            },
            {
              icon: Wrench,
              title: 'Custo de Manutenção',
              desc: 'VPS, Docker, PM2, updates do Baileys, reconexão QR Code periódica.',
            },
          ].map((item) => (
            <div key={item.title} className="space-y-1.5">
              <div className="flex items-center gap-2">
                <item.icon className="text-accent-red" size={14} />
                <p className="text-xs font-bold text-text-primary">{item.title}</p>
              </div>
              <p className="text-xs leading-relaxed text-text-muted">{item.desc}</p>
            </div>
          ))}
        </div>
      </CardAccent>

      {/* Next Steps */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="rounded-xl border border-brand/20 bg-gradient-to-r from-brand/5 to-accent-blue/5 p-5"
      >
        <div className="flex items-center gap-2 mb-3">
          <MessageCircle className="text-brand" size={18} />
          <h3 className="text-sm font-bold text-text-primary">Próximos Passos</h3>
        </div>
        <div className="grid gap-3 md:grid-cols-3">
          {[
            {
              step: '1',
              title: 'Resolver bloqueio WABA',
              desc: 'Abrir chamado formal na Meta para desbloqueio do portfólio empresarial da ArcelorMittal.',
            },
            {
              step: '2',
              title: 'Avaliar BSP como Plano B',
              desc: 'Caso o desbloqueio não avance, contratar BSP oficial (Twilio/360dialog) para contornar o problema.',
            },
            {
              step: '3',
              title: 'Integrar Estela via API Oficial',
              desc: 'Com a WABA ativa, integrar o chatbot Estela usando webhooks + Graph API com compliance total.',
            },
          ].map((item) => (
            <div key={item.step} className="space-y-1.5">
              <div className="flex items-center gap-2">
                <div className="flex h-5 w-5 items-center justify-center rounded-full bg-brand/20 text-[10px] font-bold text-brand">
                  {item.step}
                </div>
                <p className="text-xs font-bold text-text-primary">{item.title}</p>
              </div>
              <p className="text-xs leading-relaxed text-text-muted">{item.desc}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
