import type { Category } from '../types'

const keywordMap: Array<{ match: RegExp; category: Category }> = [
  { match: /(mcdonalds|starbucks|chipotle|ubereats|doordash|restaurant|cafe|dining)/i, category: 'Food' },
  { match: /(uber|lyft|metro|bus|subway|train|gas|shell|chevron)/i, category: 'Transportation' },
  { match: /(rent|landlord|property|apartment|mortgage)/i, category: 'Rent' },
  { match: /(netflix|spotify|hulu|prime video|cinema|theater|game|steam)/i, category: 'Entertainment' },
  { match: /(utility|electric|water|gas bill|internet|comcast|verizon|att)/i, category: 'Utilities' },
  { match: /(pharmacy|doctor|clinic|hospital|medical)/i, category: 'Healthcare' },
  { match: /(amazon|target|walmart|best buy|store)/i, category: 'Shopping' },
  { match: /(salary|payroll|deposit)/i, category: 'Income' },
]

export function autoCategorize(description: string, amount: number): Category {
  if (amount > 0) return 'Income'
  for (const rule of keywordMap) {
    if (rule.match.test(description)) return rule.category
  }
  return 'Other'
}


