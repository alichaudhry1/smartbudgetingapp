import { create } from 'zustand'
import { load, save } from '../services/storage'
import type { SavingsGoal, Transaction } from '../types'

interface DataState {
  transactions: Transaction[]
  goals: SavingsGoal[]
  addTransaction: (t: Transaction) => void
  addTransactions: (t: Transaction[]) => void
  removeTransaction: (id: string) => void
  upsertGoal: (g: SavingsGoal) => void
  updateGoalProgress: (id: string, currentAmount: number) => void
}

const txKey = 'sb_transactions'
const goalsKey = 'sb_goals'

export const useData = create<DataState>((set, get) => ({
  transactions: load<Transaction[]>(txKey, []),
  goals: load<SavingsGoal[]>(goalsKey, []),
  addTransaction: (t) => set((s) => {
    const next = [t, ...s.transactions]
    save(txKey, next)
    return { transactions: next }
  }),
  addTransactions: (t) => set((s) => {
    const next = [...t, ...s.transactions]
    save(txKey, next)
    return { transactions: next }
  }),
  removeTransaction: (id) => set((s) => {
    const next = s.transactions.filter(t => t.id !== id)
    save(txKey, next)
    return { transactions: next }
  }),
  upsertGoal: (g) => set((s) => {
    const idx = s.goals.findIndex(x => x.id === g.id)
    const next = [...s.goals]
    if (idx >= 0) next[idx] = g; else next.unshift(g)
    save(goalsKey, next)
    return { goals: next }
  }),
  updateGoalProgress: (id, currentAmount) => set((s) => {
    const next = s.goals.map(g => g.id === id ? { ...g, currentAmount } : g)
    save(goalsKey, next)
    return { goals: next }
  })
}))


