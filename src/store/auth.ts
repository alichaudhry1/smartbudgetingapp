import { create } from 'zustand'
import { load, save } from '../services/storage'

interface AuthState {
  user: { id: string; name: string } | null
  signin: (name: string) => void
  signout: () => void
}

export const useAuth = create<AuthState>((set) => ({
  user: load('sb_user', null as any),
  signin: (name: string) => set(() => {
    const user = { id: crypto.randomUUID(), name }
    save('sb_user', user)
    return { user }
  }),
  signout: () => set(() => { save('sb_user', null); return { user: null } }),
}))


