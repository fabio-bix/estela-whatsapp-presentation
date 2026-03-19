import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';

interface RefLink {
  category: string;
  categoryColor: string;
  links: { label: string; url: string; note?: string }[];
}

const references: RefLink[] = [
  {
    category: 'API Oficial Meta',
    categoryColor: '#3b82f6',
    links: [
      {
        label: 'WhatsApp Business Platform — Documentação Oficial',
        url: 'https://developers.facebook.com/docs/whatsapp/cloud-api',
        note: 'Cloud API — referência principal',
      },
      {
        label: 'Meta Business Suite — Verificação de Portfólio',
        url: 'https://business.facebook.com',
        note: 'Gerenciamento do portfólio empresarial',
      },
      {
        label: 'Modelo de Preços WhatsApp Business',
        url: 'https://developers.facebook.com/docs/whatsapp/pricing',
        note: 'Precificação por conversa/template',
      },
    ],
  },
  {
    category: 'Evolution API',
    categoryColor: '#22c55e',
    links: [
      {
        label: 'Evolution API — Repositório GitHub',
        url: 'https://github.com/EvolutionAPI/evolution-api',
        note: 'Código-fonte e documentação',
      },
      {
        label: 'Evolution API — Documentação Oficial',
        url: 'https://doc.evolution-api.com',
        note: 'Guias de instalação e uso',
      },
      {
        label: 'Issue #2298 — Relato de Ban',
        url: 'https://github.com/EvolutionAPI/evolution-api/issues/2298',
        note: 'Caso real de ban em 1-2 dias',
      },
    ],
  },
  {
    category: 'BSP Oficiais (Parceiros Meta)',
    categoryColor: '#a855f7',
    links: [
      {
        label: 'Twilio — WhatsApp Business API',
        url: 'https://www.twilio.com/whatsapp',
        note: 'BSP mais popular, setup rápido',
      },
      {
        label: '360dialog — WhatsApp Business API',
        url: 'https://www.360dialog.com',
        note: 'Parceiro oficial com bom custo-benefício',
      },
      {
        label: 'Infobip — WhatsApp Business',
        url: 'https://www.infobip.com/channels/whatsapp',
        note: 'Plataforma omnichannel',
      },
    ],
  },
  {
    category: 'Outras Ferramentas',
    categoryColor: '#f59e0b',
    links: [
      {
        label: 'WAHA — WhatsApp HTTP API',
        url: 'https://github.com/devlikeapro/waha',
        note: 'Alternativa open source à Evolution',
      },
      {
        label: 'Typebot — Chatbot Builder',
        url: 'https://typebot.io',
        note: 'Fluxos conversacionais visuais',
      },
      {
        label: 'Baileys — WhatsApp Web API (lib base)',
        url: 'https://github.com/WhiskeySockets/Baileys',
        note: 'Biblioteca base da Evolution e WAHA',
      },
    ],
  },
];

export default function Slide09References() {
  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-1">
        <p className="text-xs font-bold uppercase tracking-widest text-brand">
          Referências
        </p>
        <h2 className="text-2xl font-extrabold tracking-tight text-text-primary lg:text-3xl">
          Links e Documentação
        </h2>
      </motion.div>

      <div className="grid gap-5 md:grid-cols-2">
        {references.map((ref, ri) => (
          <motion.div
            key={ref.category}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: ri * 0.1 }}
            className="rounded-xl border border-border bg-surface overflow-hidden"
          >
            <div className="h-1" style={{ backgroundColor: ref.categoryColor }} />
            <div className="p-5 space-y-3">
              <h3 className="text-sm font-bold text-text-primary">{ref.category}</h3>
              <ul className="space-y-2.5">
                {ref.links.map((link) => (
                  <li key={link.url}>
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-start gap-2 rounded-lg p-2 -mx-2 transition-colors hover:bg-surface-2"
                    >
                      <ExternalLink
                        size={12}
                        className="mt-1 shrink-0 text-text-muted group-hover:text-brand transition-colors"
                      />
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-text-secondary group-hover:text-brand transition-colors truncate">
                          {link.label}
                        </p>
                        {link.note && (
                          <p className="text-[10px] text-text-muted mt-0.5">{link.note}</p>
                        )}
                      </div>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="text-center text-xs text-text-muted"
      >
        Links verificados em Março 2026. Documentação oficial da Meta pode sofrer alterações sem aviso.
      </motion.p>
    </div>
  );
}
