import { motion } from 'framer-motion';
import { Tag } from '../components/Tag';
import { MessageSquareText, Calendar, User, Building2 } from 'lucide-react';

export default function Slide01Cover() {
  return (
    <div className="flex h-full items-center justify-center">
      <div className="max-w-3xl text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          className="mx-auto mb-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-brand/10"
        >
          <MessageSquareText className="text-brand" size={32} />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.4 }}
          className="text-4xl font-extrabold tracking-tight text-text-primary lg:text-5xl"
        >
          Integrações WhatsApp:
          <br />
          <span className="bg-gradient-to-r from-brand to-accent-blue bg-clip-text text-transparent">
            Qual caminho seguir?
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.4 }}
          className="mt-4 text-lg text-text-secondary"
        >
          Análise de tradeoffs para o Projeto Estela — ArcelorMittal × BIX Tecnologia
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.4 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-2"
        >
          <Tag color="blue">API Oficial Meta</Tag>
          <Tag color="green">Evolution API</Tag>
          <Tag color="purple">Alternativas</Tag>
          <Tag color="red">Análise de Risco</Tag>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.4 }}
          className="mt-12 flex items-center justify-center gap-6 text-xs text-text-muted"
        >
          <span className="flex items-center gap-1.5">
            <Calendar size={12} />
            Março 2026
          </span>
          <span className="flex items-center gap-1.5">
            <User size={12} />
            BIX Tecnologia para ArcelorMittal
          </span>
          <span className="flex items-center gap-1.5">
            <Building2 size={12} />
            BIX Tecnologia
          </span>
        </motion.div>
      </div>
    </div>
  );
}
