import { motion } from 'framer-motion';
import { CardAccent } from '../components/CardAccent';
import {
  ExternalLink,
  Shield,
  Clock,
  DollarSign,
  Server,
  MessageSquare,
  Bot,
  Send,
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Zap,
  FileText,
} from 'lucide-react';

const architectureSteps = [
  {
    icon: MessageSquare,
    color: '#22c55e',
    label: 'WhatsApp',
    desc: 'Usuário envia mensagem',
  },
  {
    icon: Shield,
    color: '#ef4444',
    label: 'Twilio',
    desc: 'Recebe via API oficial Meta',
  },
  {
    icon: Server,
    color: '#3b82f6',
    label: 'Webhook Estela',
    desc: 'POST /api/whatsapp/incoming',
  },
  {
    icon: Bot,
    color: '#a855f7',
    label: 'RAG + LLM',
    desc: 'Processa com docs de RH',
  },
  {
    icon: Send,
    color: '#22c55e',
    label: 'Resposta',
    desc: 'Twilio envia de volta ao user',
  },
];

const setupSteps = [
  {
    step: '1',
    title: 'Criar conta Twilio',
    desc: 'Cadastro em twilio.com. Verificação da empresa leva 1-2 dias úteis.',
    time: '1-2 dias',
  },
  {
    step: '2',
    title: 'Ativar WhatsApp Sender',
    desc: 'No console Twilio, solicitar número WhatsApp Business. Twilio já possui WABA verificada — não depende do portfólio bloqueado da ArcelorMittal.',
    time: '1-3 dias',
  },
  {
    step: '3',
    title: 'Configurar Webhook',
    desc: 'Apontar webhook de incoming messages para o endpoint da Estela. Twilio envia POST com corpo da mensagem, número do remetente e metadata.',
    time: '1 dia',
  },
  {
    step: '4',
    title: 'Integrar resposta',
    desc: 'Estela processa a pergunta via RAG e responde usando Twilio REST API (POST /Messages). Resposta chega ao WhatsApp do usuário.',
    time: '1-2 dias',
  },
  {
    step: '5',
    title: 'Testes e go-live',
    desc: 'Testar fluxo completo no Twilio Sandbox, depois migrar para número de produção. Não precisa de aprovação de templates para mensagens reativas.',
    time: '1-2 dias',
  },
];

const costBreakdown = [
  { item: 'Conversas reativas (24h)', value: 'Grátis*', note: 'Janela de 24h após msg do usuário' },
  { item: 'Custo Twilio por conversa', value: '~US$ 0.005', note: 'Markup sobre taxa Meta' },
  { item: 'Número WhatsApp Business', value: '~US$ 1/mês', note: 'Número dedicado Twilio' },
  { item: 'Templates proativos (se usar)', value: '~US$ 0.05/msg', note: 'Só para msgs iniciadas pela Estela' },
  { item: 'Estimativa mensal Estela', value: '< US$ 10/mês', note: 'Para ~500 conversas reativas/mês' },
];

const compliancePoints = [
  {
    icon: ShieldCheck,
    title: 'API 100% Oficial',
    desc: 'Twilio é BSP certificado pela Meta. Todas as mensagens trafegam pela Cloud API oficial — zero risco de ban.',
  },
  {
    icon: FileText,
    title: 'LGPD & Compliance',
    desc: 'Twilio possui certificações SOC 2 Type II, ISO 27001, GDPR compliance. Data Processing Agreement (DPA) disponível para contratos enterprise.',
  },
  {
    icon: Zap,
    title: 'SLA 99.95%',
    desc: 'Uptime garantido em contrato. Suporte 24/7 com escalação direta — diferente do suporte da Meta, que é lento e ineficiente.',
  },
  {
    icon: Shield,
    title: 'Auditoria & Logs',
    desc: 'Logs completos de todas as mensagens no console Twilio. Exportáveis para auditoria interna. Retenção configurável.',
  },
];

export default function Slide09TwilioDeepDive() {
  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-1">
        <div className="flex items-center gap-3">
          <p className="text-xs font-bold uppercase tracking-widest text-accent-blue">
            Deep Dive — BSP Recomendado
          </p>
          <a
            href="https://www.twilio.com/whatsapp"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[10px] text-text-muted hover:text-brand transition-colors"
          >
            <ExternalLink size={10} />
            twilio.com/whatsapp
          </a>
        </div>
        <h2 className="text-2xl font-extrabold tracking-tight text-text-primary lg:text-3xl">
          <span className="text-accent-blue">Twilio</span> como BSP para a Estela
        </h2>
      </motion.div>

      {/* Architecture flow */}
      <div>
        <p className="mb-3 text-xs font-bold uppercase tracking-widest text-text-muted">
          Arquitetura — Fluxo de Mensagem
        </p>
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex flex-wrap items-center justify-center gap-2 rounded-xl border border-border bg-surface p-4"
        >
          {architectureSteps.map((step, i) => (
            <div key={step.label} className="flex items-center gap-2">
              <div className="flex flex-col items-center gap-1.5 min-w-[80px]">
                <div
                  className="flex h-10 w-10 items-center justify-center rounded-xl"
                  style={{ backgroundColor: step.color + '15' }}
                >
                  <step.icon size={18} style={{ color: step.color }} />
                </div>
                <p className="text-[10px] font-bold text-text-primary text-center">{step.label}</p>
                <p className="text-[9px] text-text-muted text-center leading-tight max-w-[90px]">
                  {step.desc}
                </p>
              </div>
              {i < architectureSteps.length - 1 && (
                <ArrowRight size={14} className="text-text-muted shrink-0 mx-1" />
              )}
            </div>
          ))}
        </motion.div>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        {/* Left: Setup + Cost */}
        <div className="space-y-5">
          {/* Setup Timeline */}
          <CardAccent color="#3b82f6" title="Roadmap de Implementação">
            <div className="space-y-3">
              {setupSteps.map((s, i) => (
                <motion.div
                  key={s.step}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.15 + i * 0.05 }}
                  className="flex gap-3"
                >
                  <div className="flex flex-col items-center">
                    <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent-blue/20 text-[10px] font-bold text-accent-blue">
                      {s.step}
                    </div>
                    {i < setupSteps.length - 1 && (
                      <div className="w-px flex-1 bg-border mt-1" />
                    )}
                  </div>
                  <div className="pb-3">
                    <div className="flex items-center gap-2">
                      <p className="text-xs font-bold text-text-primary">{s.title}</p>
                      <span className="flex items-center gap-1 rounded-full bg-accent-blue/10 px-2 py-0.5 text-[9px] font-semibold text-accent-blue">
                        <Clock size={8} />
                        {s.time}
                      </span>
                    </div>
                    <p className="mt-1 text-[11px] leading-relaxed text-text-muted">{s.desc}</p>
                  </div>
                </motion.div>
              ))}
              <div className="flex items-center gap-2 rounded-lg bg-accent-green/10 px-3 py-2 mt-1">
                <CheckCircle2 size={14} className="text-accent-green shrink-0" />
                <p className="text-[11px] font-semibold text-accent-green">
                  Total estimado: 5-10 dias úteis até produção
                </p>
              </div>
            </div>
          </CardAccent>
        </div>

        {/* Right: Cost + Compliance */}
        <div className="space-y-5">
          {/* Cost */}
          <CardAccent color="#22c55e" title="Estimativa de Custos">
            <div className="flex items-start gap-2 mb-3">
              <DollarSign size={14} className="text-accent-green mt-0.5 shrink-0" />
              <p className="text-[11px] text-text-muted leading-relaxed">
                Para o volume da Estela (chatbot interno, baixo tráfego), o custo com Twilio é marginal.
              </p>
            </div>
            <div className="space-y-1.5">
              {costBreakdown.map((row) => (
                <div
                  key={row.item}
                  className="flex items-center justify-between rounded-lg bg-surface-2/50 px-3 py-2"
                >
                  <div>
                    <p className="text-[11px] font-medium text-text-primary">{row.item}</p>
                    <p className="text-[9px] text-text-muted">{row.note}</p>
                  </div>
                  <span className="text-xs font-bold text-accent-green whitespace-nowrap ml-3">
                    {row.value}
                  </span>
                </div>
              ))}
            </div>
            <p className="mt-3 text-[9px] text-text-muted">
              * Meta não cobra por conversas reativas dentro da janela de 24h (modelo desde mai/2025).
            </p>
          </CardAccent>

          {/* Why Twilio for ArcelorMittal */}
          <CardAccent color="#a855f7" title="Por que Twilio para a ArcelorMittal?">
            <div className="space-y-2.5">
              {compliancePoints.map((point) => (
                <div key={point.title} className="flex items-start gap-2">
                  <point.icon size={13} className="text-accent-purple mt-0.5 shrink-0" />
                  <div>
                    <p className="text-[11px] font-bold text-text-primary">{point.title}</p>
                    <p className="text-[10px] leading-relaxed text-text-muted">{point.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardAccent>
        </div>
      </div>

      {/* Bottom highlight */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="flex items-start gap-3 rounded-xl border border-accent-blue/20 bg-accent-blue/5 p-4"
      >
        <CheckCircle2 className="mt-0.5 shrink-0 text-accent-blue" size={16} />
        <p className="text-xs leading-relaxed text-text-secondary">
          <strong className="text-accent-blue">Ponto-chave:</strong> A Twilio possui sua própria WABA verificada pela Meta.
          Isso significa que <strong className="text-text-primary">o bloqueio atual do portfólio da ArcelorMittal não impede
          o uso via Twilio</strong>. A Estela pode estar operacional via WhatsApp em menos de 2 semanas,
          independente do processo de desbloqueio da conta direta com a Meta.
        </p>
      </motion.div>
    </div>
  );
}
