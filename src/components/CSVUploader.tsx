import Papa from 'papaparse'
import toast from 'react-hot-toast'
import { useData } from '../store/data'
import { autoCategorize } from '../utils/categorize'
import type { Transaction } from '../types'

export function CSVUploader() {
  const addTransactions = useData(s => s.addTransactions)

  function onFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        try {
          const parsed: Transaction[] = (results.data as any[]).map((r, idx) => {
            const description = String(r.description ?? r.merchant ?? r.payee ?? 'Unknown')
            const amount = Number(r.amount ?? r.debit ?? r.value ?? 0)
            const date = String(r.date ?? r.posted ?? new Date().toISOString())
            return {
              id: crypto.randomUUID(),
              date: new Date(date).toISOString(),
              description,
              amount: isNaN(amount) ? 0 : amount,
              category: autoCategorize(description, amount),
              source: 'csv',
            }
          })
          addTransactions(parsed)
          toast.success(`Imported ${parsed.length} transactions`)
        } catch (err) {
          console.error(err)
          toast.error('Failed to import CSV')
        }
      }
    })
    e.currentTarget.value = ''
  }

  return (
    <label className="cursor-pointer inline-flex items-center gap-2 px-3 py-2 rounded-md bg-white/10 hover:bg-white/20 text-sm">
      <input type="file" accept=".csv" className="hidden" onChange={onFile} />
      Upload CSV
    </label>
  )
}


