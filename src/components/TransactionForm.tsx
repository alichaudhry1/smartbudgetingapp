import { useState } from 'react'
import { Button } from './ui/Button'
import { autoCategorize } from '../utils/categorize'
import { useData } from '../store/data'
import type { Category, Transaction } from '../types'

export function TransactionForm() {
  const add = useData(s => s.addTransaction)
  const [description, setDescription] = useState('')
  const [amount, setAmount] = useState('')
  const [date, setDate] = useState(() => new Date().toISOString().slice(0,10))

  function submit(e: React.FormEvent) {
    e.preventDefault()
    const n = Number(amount)
    const category: Category = autoCategorize(description, n)
    const tx: Transaction = {
      id: crypto.randomUUID(),
      description,
      amount: n,
      date: new Date(date).toISOString(),
      category,
      source: 'manual'
    }
    add(tx)
    setDescription('')
    setAmount('')
  }

  return (
    <form onSubmit={submit} className="grid grid-cols-1 md:grid-cols-4 gap-3 items-end">
      <div>
        <label className="block text-xs text-gray-400 mb-1">Description</label>
        <input value={description} onChange={e=>setDescription(e.target.value)} className="w-full px-3 py-2 rounded-md bg-white/10 border border-white/10" required />
      </div>
      <div>
        <label className="block text-xs text-gray-400 mb-1">Amount (negative = expense)</label>
        <input value={amount} onChange={e=>setAmount(e.target.value)} type="number" step="0.01" className="w-full px-3 py-2 rounded-md bg-white/10 border border-white/10" required />
      </div>
      <div>
        <label className="block text-xs text-gray-400 mb-1">Date</label>
        <input value={date} onChange={e=>setDate(e.target.value)} type="date" className="w-full px-3 py-2 rounded-md bg-white/10 border border-white/10" required />
      </div>
      <Button type="submit">Add</Button>
    </form>
  )
}


