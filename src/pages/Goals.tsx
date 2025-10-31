import { useState } from 'react'
import { Card, CardBody, CardHeader } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { useData } from '../store/data'

export default function GoalsPage() {
  const { goals, upsertGoal, updateGoalProgress } = useData()
  const [name, setName] = useState('Vacation Fund')
  const [targetAmount, setTargetAmount] = useState('500')
  const [deadline, setDeadline] = useState(() => new Date(new Date().setMonth(new Date().getMonth()+6)).toISOString().slice(0,10))

  function addGoal(e: React.FormEvent) {
    e.preventDefault()
    upsertGoal({
      id: crypto.randomUUID(),
      name,
      targetAmount: Number(targetAmount),
      currentAmount: 0,
      deadline: new Date(deadline).toISOString(),
      createdAt: new Date().toISOString(),
    })
    setName('')
    setTargetAmount('')
  }

  return (
    <div className="grid gap-4">
      <Card>
        <CardHeader>Create Goal</CardHeader>
        <CardBody>
          <form onSubmit={addGoal} className="grid md:grid-cols-4 gap-3 items-end">
            <div>
              <label className="block text-xs text-gray-400 mb-1">Name</label>
              <input value={name} onChange={e=>setName(e.target.value)} className="w-full px-3 py-2 rounded-md bg-white/10 border border-white/10" required />
            </div>
            <div>
              <label className="block text-xs text-gray-400 mb-1">Target</label>
              <input value={targetAmount} onChange={e=>setTargetAmount(e.target.value)} type="number" step="0.01" className="w-full px-3 py-2 rounded-md bg-white/10 border border-white/10" required />
            </div>
            <div>
              <label className="block text-xs text-gray-400 mb-1">Deadline</label>
              <input value={deadline} onChange={e=>setDeadline(e.target.value)} type="date" className="w-full px-3 py-2 rounded-md bg-white/10 border border-white/10" required />
            </div>
            <Button type="submit">Add Goal</Button>
          </form>
        </CardBody>
      </Card>

      <div className="grid gap-3">
        {goals.map(g => {
          const progress = Math.min(100, Math.round((g.currentAmount / g.targetAmount) * 100))
          // simple suggestion
          const suggestion = progress < 50 ? 'Cut back on dining out to save faster.' : 'Nice pace! Keep it steady.'
          return (
            <Card key={g.id}>
              <CardHeader className="flex items-center justify-between">
                <div className="font-medium">{g.name}</div>
                <div className="text-sm text-gray-400">Target ${g.targetAmount.toFixed(2)} by {new Date(g.deadline).toDateString()}</div>
              </CardHeader>
              <CardBody>
                <div className="flex items-center gap-3">
                  <div className="grow">
                    <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                      <div className="h-full bg-brand-500" style={{ width: `${progress}%` }} />
                    </div>
                    <div className="text-xs text-gray-400 mt-1">${g.currentAmount.toFixed(2)} / ${g.targetAmount.toFixed(2)} — {progress}%</div>
                  </div>
                  <div className="w-44">
                    <label className="block text-xs text-gray-400 mb-1">Update progress</label>
                    <input type="number" step="0.01" defaultValue={g.currentAmount} className="w-full px-2 py-2 rounded-md bg-white/10 border border-white/10" onBlur={(e)=>updateGoalProgress(g.id, Number(e.target.value))} />
                  </div>
                </div>
                <div className="text-xs text-gray-300 mt-3">Suggestion: {suggestion}</div>
              </CardBody>
            </Card>
          )
        })}
      </div>
    </div>
  )
}


