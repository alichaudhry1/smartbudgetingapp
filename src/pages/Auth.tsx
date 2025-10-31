import { useState } from 'react'
import { useAuth } from '../store/auth'
import { Button } from '../components/ui/Button'

export default function AuthPage() {
  const { user, signin, signout } = useAuth()
  const [name, setName] = useState('Alex')

  if (user) {
    return (
      <div className="max-w-md mx-auto text-center space-y-4">
        <div>Signed in as <span className="font-semibold">{user.name}</span></div>
        <Button onClick={()=>signout()}>Sign out</Button>
      </div>
    )
  }

  return (
    <div className="max-w-md mx-auto">
      <div className="text-2xl font-semibold mb-4">Welcome</div>
      <form onSubmit={(e)=>{e.preventDefault(); signin(name)}} className="flex gap-3">
        <input value={name} onChange={e=>setName(e.target.value)} className="grow px-3 py-2 rounded-md bg-white/10 border border-white/10" placeholder="Your name" />
        <Button type="submit">Continue</Button>
      </form>
    </div>
  )
}


