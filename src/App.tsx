import { Toaster } from 'react-hot-toast'
import { motion } from 'framer-motion'
import { Routes, Route, Navigate, Link } from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import TransactionsPage from './pages/Transactions'
import GoalsPage from './pages/Goals'
import AuthPage from './pages/Auth'

function App() {
  return (
    <div className="min-h-full">
      <Toaster position="top-right" />
      <header className="border-b border-white/10 sticky top-0 bg-gray-950/70 backdrop-blur z-10">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <Link to="/" className="font-semibold tracking-tight text-brand-300">Smart Budget</Link>
          <nav className="flex gap-4 text-sm text-gray-300">
            <Link to="/dashboard" className="hover:text-white">Dashboard</Link>
            <Link to="/transactions" className="hover:text-white">Transactions</Link>
            <Link to="/goals" className="hover:text-white">Goals</Link>
          </nav>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-6">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/transactions" element={<TransactionsPage />} />
          <Route path="/goals" element={<GoalsPage />} />
          <Route path="/auth" element={<AuthPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  )
}

function Landing() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="grid md:grid-cols-2 gap-6 items-center"
    >
      <div className="space-y-4">
        <h1 className="text-3xl md:text-4xl font-semibold">Make your money feel simple</h1>
        <p className="text-gray-300">Categorize spending, predict upcoming bills, and hit your savings goals with a playful, interactive dashboard.</p>
        <div className="flex gap-3">
          <Link to="/dashboard" className="px-4 py-2 rounded-lg bg-brand-500 hover:bg-brand-400 text-white">Open Dashboard</Link>
          <Link to="/transactions" className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20">Add Transactions</Link>
        </div>
      </div>
      <div className="aspect-video rounded-xl border border-white/10 bg-gradient-to-br from-brand-900/40 to-brand-500/10" />
    </motion.section>
  )
}

function Placeholder({ title }: { title: string }) {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-gray-400">
      {title} — coming next in this session.
    </motion.div>
  )
}

export default App


