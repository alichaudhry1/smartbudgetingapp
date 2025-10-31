import Calendar from 'react-calendar'
import 'react-calendar/dist/Calendar.css'
import type { PredictedExpense } from '../types'

export function CalendarView({ items }: { items: PredictedExpense[] }) {
  const dates = new Map(items.map(i => [new Date(i.expectedDate).toDateString(), i]))
  return (
    <div className="[&_.react-calendar]:!bg-transparent [&_.react-calendar__tile--now]:!bg-white/10 [&_.react-calendar__tile]:!text-gray-200 [&_.react-calendar__tile--active]:!bg-brand-500">
      <Calendar tileContent={({ date }) => {
        const key = date.toDateString()
        const it = dates.get(key)
        return it ? <div className="mt-1 text-[10px] text-red-300">${it.amount.toFixed(0)}</div> : null
      }} />
    </div>
  )
}


