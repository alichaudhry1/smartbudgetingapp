export type Category = 'Food' | 'Transportation' | 'Rent' | 'Entertainment' | 'Utilities' | 'Healthcare' | 'Shopping' | 'Income' | 'Other'

export interface Transaction {
  id: string
  date: string // ISO date
  description: string
  amount: number // negative for expenses, positive for income
  category: Category
  source?: 'manual' | 'csv'
}

export interface SavingsGoal {
  id: string
  name: string
  targetAmount: number
  currentAmount: number
  deadline: string // ISO date
  createdAt: string
}

export interface PredictedExpense {
  id: string
  name: string
  category: Category
  expectedDate: string // ISO
  amount: number
  confidence: number // 0..1
}


