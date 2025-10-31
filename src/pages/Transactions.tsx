import { Card, CardBody, CardHeader } from '../components/ui/Card'
import { TransactionForm } from '../components/TransactionForm'
import { CSVUploader } from '../components/CSVUploader'
import { useData } from '../store/data'

export default function TransactionsPage() {
  const { transactions, removeTransaction } = useData()
  return (
    <div className="grid gap-4">
      <Card>
        <CardHeader className="flex items-center justify-between">Add Transactions</CardHeader>
        <CardBody>
          <div className="flex flex-col md:flex-row md:items-center gap-3">
            <TransactionForm />
            <div className="md:ml-auto"><CSVUploader /></div>
          </div>
        </CardBody>
      </Card>

      <Card>
        <CardHeader>Recent</CardHeader>
        <CardBody>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="text-gray-400">
                <tr>
                  <th className="text-left font-normal py-2">Date</th>
                  <th className="text-left font-normal py-2">Description</th>
                  <th className="text-left font-normal py-2">Category</th>
                  <th className="text-right font-normal py-2">Amount</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {transactions.map(t => (
                  <tr key={t.id} className="border-t border-white/10">
                    <td className="py-2">{new Date(t.date).toLocaleDateString()}</td>
                    <td className="py-2">{t.description}</td>
                    <td className="py-2">{t.category}</td>
                    <td className="py-2 text-right {t.amount<0?'text-red-400':'text-green-400'}">${t.amount.toFixed(2)}</td>
                    <td className="py-2 text-right"><button onClick={()=>removeTransaction(t.id)} className="text-xs text-red-300 hover:text-red-200">Delete</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardBody>
      </Card>
    </div>
  )
}


