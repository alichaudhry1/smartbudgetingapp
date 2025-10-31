import { useEffect, useMemo, useState } from 'react'
import { Card, CardBody, CardHeader } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { useData } from '../store/data'
import { SpendingPie } from '../components/SpendingPie'
import { predictRecurringExpenses } from '../utils/predict'
import { CalendarView } from '../components/CalendarView'
import toast from 'react-hot-toast'
import { DndContext, DragEndEvent } from '@dnd-kit/core'
import { arrayMove, SortableContext, useSortable, verticalListSortingStrategy } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'

function WidgetContainer({ id, children }: { id: string; children: React.ReactNode }) {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id })
  const style = { transform: CSS.Transform.toString(transform), transition }
  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners} className="cursor-grab active:cursor-grabbing">
      {children}
    </div>
  )
}

export default function Dashboard() {
  const { transactions, goals } = useData()
  const [widgets, setWidgets] = useState<string[]>(['summary','spending','upcoming','goals'])

  const totalSpent = useMemo(() => transactions.filter(t=>t.amount<0).reduce((a,b)=>a+Math.abs(b.amount),0), [transactions])
  const totalIncome = useMemo(() => transactions.filter(t=>t.amount>0).reduce((a,b)=>a+b.amount,0), [transactions])
  const predictions = useMemo(() => predictRecurringExpenses(transactions), [transactions])

  useEffect(() => {
    // Simple tip: if Food spending increased >20% vs previous period
    const now = Date.now()
    const days = (d: string) => (now - new Date(d).getTime()) / 86400000
    const recent = transactions.filter(t => t.amount < 0 && days(t.date) <= 30 && t.category === 'Food').reduce((a,b)=>a+Math.abs(b.amount),0)
    const prev = transactions.filter(t => t.amount < 0 && days(t.date) > 30 && days(t.date) <= 60 && t.category === 'Food').reduce((a,b)=>a+Math.abs(b.amount),0)
    if (prev > 0 && recent > prev * 1.2) {
      toast("You're spending over 20% more than usual on dining.")
    }
  }, [transactions])

  function onDragEnd(e: DragEndEvent) {
    const {active, over} = e
    if (!over || active.id === over.id) return
    const oldIndex = widgets.indexOf(String(active.id))
    const newIndex = widgets.indexOf(String(over.id))
    setWidgets(arrayMove(widgets, oldIndex, newIndex))
  }

  return (
    <DndContext onDragEnd={onDragEnd}>
      <SortableContext items={widgets} strategy={verticalListSortingStrategy}>
        <div className="grid gap-4">
          {widgets.map(id => (
            <WidgetContainer id={id} key={id}>
              {id === 'summary' && (
                <Card>
                  <CardHeader>Monthly Summary</CardHeader>
                  <CardBody>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                      <div>
                        <div className="text-gray-400">Income</div>
                        <div className="text-green-400 font-semibold">${totalIncome.toFixed(2)}</div>
                      </div>
                      <div>
                        <div className="text-gray-400">Spent</div>
                        <div className="text-red-400 font-semibold">${totalSpent.toFixed(2)}</div>
                      </div>
                      <div>
                        <div className="text-gray-400">Net</div>
                        <div className="font-semibold">${(totalIncome-totalSpent).toFixed(2)}</div>
                      </div>
                      <div>
                        <div className="text-gray-400">Goals</div>
                        <div className="font-semibold">{goals.length}</div>
                      </div>
                    </div>
                  </CardBody>
                </Card>
              )}
              {id === 'spending' && (
                <Card>
                  <CardHeader>Spending by Category</CardHeader>
                  <CardBody>
                    <SpendingPie transactions={transactions} />
                  </CardBody>
                </Card>
              )}
              {id === 'upcoming' && (
                <Card>
                  <CardHeader>Upcoming Expenses (Predicted)</CardHeader>
                  <CardBody>
                    <div className="grid md:grid-cols-2 gap-3 text-sm">
                      {predictions.slice(0,6).map(p => (
                        <div key={p.id} className="flex items-center justify-between p-3 rounded-md bg-white/5 border border-white/10">
                          <div>
                            <div className="font-medium">{p.name}</div>
                            <div className="text-xs text-gray-400">{new Date(p.expectedDate).toDateString()}</div>
                          </div>
                          <div className="text-right">
                            <div>${p.amount.toFixed(2)}</div>
                            <div className="text-xs text-gray-400">{Math.round(p.confidence*100)}% conf</div>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="mt-4">
                      <CalendarView items={predictions} />
                    </div>
                  </CardBody>
                </Card>
              )}
              {id === 'goals' && (
                <Card>
                  <CardHeader>Savings Goals</CardHeader>
                  <CardBody>
                    <div className="space-y-3">
                      {goals.length === 0 && <div className="text-sm text-gray-400">No goals yet. Add one in Goals page.</div>}
                      {goals.map(g => {
                        const progress = Math.min(100, Math.round((g.currentAmount / g.targetAmount) * 100))
                        return (
                          <div key={g.id}>
                            <div className="flex justify-between text-sm mb-1"><span className="font-medium">{g.name}</span><span>{progress}%</span></div>
                            <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                              <div className="h-full bg-brand-500" style={{ width: `${progress}%` }} />
                            </div>
                            <div className="text-xs text-gray-400 mt-1">${g.currentAmount.toFixed(2)} / ${g.targetAmount.toFixed(2)} by {new Date(g.deadline).toDateString()}</div>
                          </div>
                        )
                      })}
                    </div>
                  </CardBody>
                </Card>
              )}
            </WidgetContainer>
          ))}
        </div>
      </SortableContext>
    </DndContext>
  )
}


