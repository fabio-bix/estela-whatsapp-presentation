import { motion } from 'framer-motion';
import { CardAccent } from '../components/CardAccent';
import { Target, ShieldAlert, MessageSquare, Bot, Send, AlertTriangle } from 'lucide-react';

export default function Slide02Context() {
  return (
    <div className="mx-auto max-w-5xl space-y-8">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="space-y-1"
      >
        <p className="text-xs font-bold uppercase tracking-widest text-accent-blue">
          Contexto
        </p>
        <h2 className="text-2xl font-extrabold tracking-tight text-text-primary lg:text-3xl">
          Por que estamos aqui?
        </h2>
      </motion.div>

      {/* Two cards side by side */}
      <div className="grid gap-5 md:grid-cols-2">
        <CardAccent color="#3b82f6" title="O Objetivo">
          <div className="flex items-start gap-3">
            <Target className="mt-0.5 shrink-0 text-accent-blue" size={18} />
            <p className="text-sm leading-relaxed text-text-secondary">
              Chatbot <strong className="text-text-primary">Estela</strong> precisa ser acessível via
              WhatsApp para dependentes e usuários sem acesso ao Teams.
            </p>
          </div>
        </CardAccent>

        <CardAccent color="#ef4444" title="O Bloqueio Atual">
          <div className="flex items-start gap-3">
            <ShieldAlert className="mt-0.5 shrink-0 text-accent-red" size={18} />
            <p className="text-sm leading-relaxed text-text-secondary">
              WABA da ArcelorMittal <strong className="text-accent-red">bloqueada pela Meta</strong> por
              violação de política — suporte lento e sem resolução.
            </p>
          </div>
        </CardAccent>
      </div>

      {/* Flow grid */}
      <div>
        <p className="mb-3 text-xs font-bold uppercase tracking-widest text-text-muted">
          Fluxo da Estela
        </p>
        <div className="grid gap-4 md:grid-cols-3">
          {[
            {
              icon: MessageSquare,
              color: '#3b82f6',
              title: 'Receber pergunta',
              desc: 'Usuário envia dúvida via WhatsApp',
            },
            {
              icon: Bot,
              color: '#a855f7',
              title: 'Processar com RAG',
              desc: 'Estela busca nos documentos de RH',
            },
            {
              icon: Send,
              color: '#22c55e',
              title: 'Responder ao usuário',
              desc: 'Resposta formatada no WhatsApp',
            },
          ].map((step, i) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + i * 0.1 }}
              className="flex items-start gap-3 rounded-xl border border-border bg-surface p-4"
            >
              <div
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg"
                style={{ backgroundColor: step.color + '15' }}
              >
                <step.icon size={18} style={{ color: step.color }} />
              </div>
              <div>
                <p className="text-sm font-semibold text-text-primary">{step.title}</p>
                <p className="mt-0.5 text-xs text-text-muted">{step.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Alert card */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="flex items-start gap-3 rounded-xl border border-accent-yellow/20 bg-accent-yellow/5 p-4"
      >
        <AlertTriangle className="mt-0.5 shrink-0 text-accent-yellow" size={18} />
        <p className="text-sm leading-relaxed text-text-secondary">
          <strong className="text-accent-yellow">Contexto importante:</strong> Este é um chatbot
          corporativo interno de empresa global. Uso sem envio em massa, sem fins comerciais
          externos, usuários opted-in. Isso muda o perfil de risco e a escolha ideal de API.
        </p>
      </motion.div>
    </div>
  );
}
