import { Pie, PieChart, Cell, ResponsiveContainer, Tooltip } from 'recharts'
import type { Transaction } from '../types'

const COLORS = ['#38cdb0','#60a5fa','#f59e0b','#ef4444','#a78bfa','#f472b6','#34d399','#f97316','#22d3ee']

export function SpendingPie({ transactions }: { transactions: Transaction[] }) {
  const byCategory: Record<string, number> = {}
  for (const t of transactions) {
    if (t.amount >= 0) continue
    byCategory[t.category] = (byCategory[t.category] ?? 0) + Math.abs(t.amount)
  }
  const data = Object.entries(byCategory).map(([name, value]) => ({ name, value }))

  return (
    <div className="w-full h-64">
      <ResponsiveContainer>
        <PieChart>
          <Pie data={data} dataKey="value" nameKey="name" innerRadius={48} outerRadius={80} paddingAngle={3}>
            {data.map((_, idx) => <Cell key={idx} fill={COLORS[idx % COLORS.length]} />)}
          </Pie>
          <Tooltip contentStyle={{ background: 'rgba(15,23,42,0.9)', border: '1px solid rgba(255,255,255,0.1)', color: 'white' }} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  )
}


