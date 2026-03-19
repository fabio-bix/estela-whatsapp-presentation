export type CellRating = 'good' | 'mid' | 'bad';

export interface ComparisonRow {
  criteria: string;
  apiOficial: { text: string; rating: CellRating };
  evolution: { text: string; rating: CellRating };
  bsp: { text: string; rating: CellRating };
  evolutionV2: { text: string; rating: CellRating };
}

export const comparisonData: ComparisonRow[] = [
  {
    criteria: 'Oficialidade',
    apiOficial: { text: '✓ Oficial Meta', rating: 'good' },
    evolution: { text: '✗ Não oficial', rating: 'bad' },
    bsp: { text: '✓ Oficial Meta', rating: 'good' },
    evolutionV2: { text: '✓ Oficial Meta', rating: 'good' },
  },
  {
    criteria: 'Risco de ban',
    apiOficial: { text: 'Zero', rating: 'good' },
    evolution: { text: 'Alto — casos reais', rating: 'bad' },
    bsp: { text: 'Zero', rating: 'good' },
    evolutionV2: { text: 'Zero', rating: 'good' },
  },
  {
    criteria: 'Compliance / LGPD',
    apiOficial: { text: 'Total', rating: 'good' },
    evolution: { text: 'Nenhum', rating: 'bad' },
    bsp: { text: 'Total', rating: 'good' },
    evolutionV2: { text: 'Total', rating: 'good' },
  },
  {
    criteria: 'Velocidade de setup',
    apiOficial: { text: 'Lenta — burocracia Meta', rating: 'bad' },
    evolution: { text: 'Rápida — horas', rating: 'good' },
    bsp: { text: 'Rápida — dias', rating: 'good' },
    evolutionV2: { text: 'Moderada', rating: 'mid' },
  },
  {
    criteria: 'Custo',
    apiOficial: { text: 'Baixo p/ uso reativo*', rating: 'mid' },
    evolution: { text: 'Zero', rating: 'good' },
    bsp: { text: 'Baixo + markup BSP', rating: 'mid' },
    evolutionV2: { text: 'Baixo sem markup', rating: 'good' },
  },
  {
    criteria: 'Manutenção',
    apiOficial: { text: 'Baixa', rating: 'good' },
    evolution: { text: 'Alta — VPS Docker updates', rating: 'bad' },
    bsp: { text: 'Mínima — gerenciado', rating: 'good' },
    evolutionV2: { text: 'Moderada', rating: 'mid' },
  },
  {
    criteria: 'Estabilidade',
    apiOficial: { text: 'Alta', rating: 'good' },
    evolution: { text: 'Baixa — depende VPS', rating: 'bad' },
    bsp: { text: 'Alta — SLA', rating: 'good' },
    evolutionV2: { text: 'Moderada', rating: 'mid' },
  },
  {
    criteria: 'Adequado p/ ArcelorMittal',
    apiOficial: { text: '✓ Sim', rating: 'good' },
    evolution: { text: '✗ Não recomendado', rating: 'bad' },
    bsp: { text: '✓ Sim', rating: 'good' },
    evolutionV2: { text: '✓ Sim', rating: 'good' },
  },
  {
    criteria: 'Contorna bloqueio atual',
    apiOficial: { text: 'Não — mesmo portfólio', rating: 'mid' },
    evolution: { text: 'Sim — novo número', rating: 'good' },
    bsp: { text: 'Sim — conta BSP', rating: 'good' },
    evolutionV2: { text: 'Depende', rating: 'mid' },
  },
];

export const officialApiPros = [
  '100% oficial — zero risco de ban por uso indevido',
  'SLA e suporte da Meta',
  'Compliance total: LGPD, auditoria, governança corporativa',
  'Portfólio já verificado — o mais difícil já foi feito',
  'Estabilidade: Meta não vai quebrar sua própria API',
  'Escala ilimitada sem risco de suspensão por volume',
  'API Manager da MS já pronto e integrado',
  'Ideal para empresa de grande porte com requisitos de segurança',
];

export const officialApiCons = [
  'Suporte da Meta é lento e pouco eficiente',
  'Documentação fragmentada e burocrática',
  'Processo de verificação e desbloqueio moroso',
  'Templates precisam de aprovação prévia para msgs proativas',
  'Custo por mensagem (modelo por msg desde mai/2025)',
  'Conta atual bloqueada — requer resolução antes de usar',
];

export const evolutionPros = [
  'Gratuita e open source (sem custo por mensagem)',
  'Setup rápido via Docker (produtivo em horas)',
  'Sem burocracia de verificação ou aprovação de templates',
  'Sem bloqueio de conta atual — começa do zero',
  'Equipe BIX já possui experiência com a ferramenta',
  'Integra com Typebot, Chatwoot, OpenAI nativamente',
  'Multi-sessão: múltiplos números na mesma instância',
];

export const evolutionCons = [
  '⚠️ Viola os ToS da Meta — risco real de ban sem aviso',
  'Instável: depende de VPS próprio + estabilidade de rede',
  'Meta pode alterar protocolo a qualquer momento quebrando tudo',
  'Issues reais: ban após 1–2 dias (GitHub Issue #2298)',
  'Requer manutenção: PM2, Docker, updates do Baileys',
  'Sem SLA — suporte apenas via comunidade',
  'Compliance e governança comprometidos',
  'Reconectar via QR Code periodicamente',
];

export interface AlternativeOption {
  icon: string;
  color: string;
  title: string;
  subtitle: string;
  description: string;
  badgeText: string;
  badgeType: 'good' | 'mid' | 'bad';
  url?: string;
}

export const alternatives: AlternativeOption[] = [
  {
    icon: '🟣',
    color: '#a855f7',
    title: 'WAHA (WhatsApp HTTP API)',
    subtitle: 'Open Source',
    description:
      'Alternativa à Evolution, baseada em Baileys/NOWEB. Mesmas vantagens (gratuita, Docker) e mesmos riscos (não oficial, viola ToS, risco de ban). Versão Plus paga tem melhor estabilidade. Boa para prototipagem, não recomendada para produção corporativa.',
    badgeText: '⚠️ Mesmo perfil de risco que Evolution',
    badgeType: 'mid',
    url: 'https://github.com/devlikeapro/waha',
  },
  {
    icon: '🔵',
    color: '#3b82f6',
    title: 'BSP Oficial',
    subtitle: 'Twilio, Infobip, MessageBird, 360dialog',
    description:
      'Parceiros oficiais da Meta que abstraem toda a complexidade. Setup em dias sem lidar com Business Manager. Custo: markup sobre msgs da Meta (~10–30%). Para chatbot de baixo volume como Estela, custo marginal. Resolveria o problema do bloqueio atual imediatamente — conta BSP já verificada.',
    badgeText: '✅ Oficial + Rápido + Sem burocracia',
    badgeType: 'good',
    url: 'https://www.twilio.com/whatsapp',
  },
  {
    icon: '🟡',
    color: '#f59e0b',
    title: 'Typebot + Evolution API',
    subtitle: 'Combo open source',
    description:
      'Typebot é ferramenta de fluxos conversacionais que integra nativamente com Evolution. Permite montar chatbot com interface visual e conectar à Estela via webhook. Mantém os riscos da Evolution.',
    badgeText: '⚠️ Útil para POC/sandbox, arriscado para produção',
    badgeType: 'mid',
    url: 'https://typebot.io',
  },
  {
    icon: '🟢',
    color: '#22c55e',
    title: 'Evolution API v2 + Cloud API Oficial',
    subtitle: 'Modo oficial da Evolution',
    description:
      'Pouco conhecido: Evolution v2 suporta modo WhatsApp Business API oficial (além do Baileys). Usa Evolution como camada de abstração por cima da API oficial — simplicidade da Evolution sem violar ToS. Requer portfólio verificado (ArcelorMittal já tem).',
    badgeText: '✅ Interessante — simplifica sem perder compliance',
    badgeType: 'good',
    url: 'https://doc.evolution-api.com',
  },
];
