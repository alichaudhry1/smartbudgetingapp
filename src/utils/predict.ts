import { addMonths, endOfMonth, formatISO, isSameDay, startOfMonth } from 'date-fns'
import type { PredictedExpense, Transaction } from '../types'

// Very lightweight recurring detection: find descriptions that repeat monthly around similar dates
export function predictRecurringExpenses(transactions: Transaction[], lookbackMonths = 6): PredictedExpense[] {
  const now = new Date()
  const from = addMonths(now, -lookbackMonths)
  const recent = transactions.filter(t => new Date(t.date) >= from && t.amount < 0)

  const byMerchant: Record<string, Transaction[]> = {}
  for (const t of recent) {
    const key = normalizeMerchant(t.description)
    byMerchant[key] ||= []
    byMerchant[key].push(t)
  }

  const results: PredictedExpense[] = []
  for (const [merchant, txs] of Object.entries(byMerchant)) {
    if (txs.length < 2) continue
    // compute typical day-of-month and median amount
    const days = txs.map(t => new Date(t.date).getDate())
    const medianDay = median(days)
    const amounts = txs.map(t => Math.abs(t.amount))
    const medianAmount = median(amounts)

    // Next expected date = next month around median day; adjust to month bounds
    const nextMonth = addMonths(now, 1)
    const som = startOfMonth(nextMonth)
    const eom = endOfMonth(nextMonth)
    const candidate = new Date(som)
    candidate.setDate(Math.min(Math.max(medianDay, som.getDate()), eom.getDate()))

    // Confidence: frequency over lookback
    const monthsSet = new Set(txs.map(t => `${new Date(t.date).getFullYear()}-${new Date(t.date).getMonth()}`))
    const confidence = Math.min(1, monthsSet.size / lookbackMonths)

    // category = most recent entry's category
    const last = txs.sort((a,b) => +new Date(b.date) - +new Date(a.date))[0]

    results.push({
      id: `pred-${merchant}-${formatISO(candidate, { representation: 'date' })}`,
      name: titleCase(merchant),
      category: last.category,
      expectedDate: formatISO(candidate, { representation: 'complete' }),
      amount: roundToCents(medianAmount),
      confidence,
    })
  }

  // Deduplicate by date+name
  return dedupe(results)
}

function normalizeMerchant(text: string): string {
  return text.trim().toLowerCase().replace(/[^a-z0-9]+/g, ' ').replace(/\s+/g, ' ').trim()
}

function titleCase(text: string): string {
  return text.split(' ').map(w => w ? w[0].toUpperCase() + w.slice(1) : w).join(' ')
}

function median(values: number[]): number {
  const arr = [...values].sort((a,b)=>a-b)
  const mid = Math.floor(arr.length/2)
  return arr.length % 2 ? arr[mid] : (arr[mid-1] + arr[mid]) / 2
}

function roundToCents(n: number): number { return Math.round(n * 100) / 100 }

function dedupe(items: PredictedExpense[]): PredictedExpense[] {
  const seen = new Set<string>()
  const out: PredictedExpense[] = []
  for (const it of items) {
    const key = `${it.name}:${new Date(it.expectedDate).toDateString()}`
    if (!seen.has(key)) { seen.add(key); out.push(it) }
  }
  return out
}


