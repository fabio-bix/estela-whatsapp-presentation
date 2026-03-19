import { motion } from 'framer-motion';
import { type ComparisonRow, type CellRating } from '../data/tradeoffs';

interface ComparisonTableProps {
  data: ComparisonRow[];
}

const ratingBg: Record<CellRating, string> = {
  good: 'bg-accent-green/10 text-accent-green',
  mid: 'bg-accent-yellow/10 text-accent-yellow',
  bad: 'bg-accent-red/10 text-accent-red',
};

function Cell({ text, rating }: { text: string; rating: CellRating }) {
  return (
    <td className={`px-3 py-2.5 text-xs font-medium rounded ${ratingBg[rating]}`}>
      {text}
    </td>
  );
}

const headers = ['Critério', 'API Oficial', 'Evolution (Baileys)', 'BSP Oficial', 'Evolution v2 + Oficial'];

export function ComparisonTable({ data }: ComparisonTableProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="w-full overflow-x-auto rounded-xl border border-border"
    >
      <table className="w-full border-collapse text-left">
        <thead>
          <tr className="border-b border-border bg-surface-2">
            {headers.map((h) => (
              <th
                key={h}
                className="px-3 py-3 text-[10px] font-bold uppercase tracking-widest text-text-muted"
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, i) => (
            <motion.tr
              key={row.criteria}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: i * 0.04 }}
              className="border-b border-border/50 last:border-0"
            >
              <td className="px-3 py-2.5 text-xs font-semibold text-text-primary whitespace-nowrap">
                {row.criteria}
              </td>
              <Cell {...row.apiOficial} />
              <Cell {...row.evolution} />
              <Cell {...row.bsp} />
              <Cell {...row.evolutionV2} />
            </motion.tr>
          ))}
        </tbody>
      </table>
    </motion.div>
  );
}
