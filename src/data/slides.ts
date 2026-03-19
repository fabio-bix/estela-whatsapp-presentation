import {
  Presentation,
  List,
  MessageSquare,
  Shield,
  Leaf,
  Shuffle,
  BarChart3,
  Target,
  Phone,
  BookOpen,
} from 'lucide-react';

export interface SlideMetadata {
  id: number;
  title: string;
  shortTitle: string;
  icon: typeof Presentation;
  accentColor: string;
}

export const slides: SlideMetadata[] = [
  {
    id: 1,
    title: 'Integrações WhatsApp: Qual caminho seguir?',
    shortTitle: 'Capa',
    icon: Presentation,
    accentColor: '#7c8cf8',
  },
  {
    id: 2,
    title: 'Agenda',
    shortTitle: 'Agenda',
    icon: List,
    accentColor: '#7c8cf8',
  },
  {
    id: 3,
    title: 'Por que estamos aqui?',
    shortTitle: 'Contexto',
    icon: MessageSquare,
    accentColor: '#3b82f6',
  },
  {
    id: 4,
    title: 'API Oficial (Meta Cloud API)',
    shortTitle: 'API Oficial',
    icon: Shield,
    accentColor: '#3b82f6',
  },
  {
    id: 5,
    title: 'Evolution API (Não Oficial)',
    shortTitle: 'Evolution API',
    icon: Leaf,
    accentColor: '#22c55e',
  },
  {
    id: 6,
    title: 'Outras Opções no Mercado',
    shortTitle: 'Alternativas',
    icon: Shuffle,
    accentColor: '#a855f7',
  },
  {
    id: 7,
    title: 'Comparativo Direto',
    shortTitle: 'Comparativo',
    icon: BarChart3,
    accentColor: '#f59e0b',
  },
  {
    id: 8,
    title: 'Recomendação e Próximos Passos',
    shortTitle: 'Recomendação',
    icon: Target,
    accentColor: '#3b82f6',
  },
  {
    id: 9,
    title: 'Twilio como BSP para a Estela',
    shortTitle: 'Twilio BSP',
    icon: Phone,
    accentColor: '#ef4444',
  },
  {
    id: 10,
    title: 'Links e Documentação',
    shortTitle: 'Referências',
    icon: BookOpen,
    accentColor: '#7c8cf8',
  },
];
