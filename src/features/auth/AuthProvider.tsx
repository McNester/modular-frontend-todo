import { useState, type ReactNode } from 'react'
import * as authApi from './authApi'
import type { User } from './authApi'
import { AuthContext } from './AuthContext'

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)

  async function login(username: string, password: string) {
    const loggedIn = await authApi.login(username, password)
    setUser(loggedIn)
  }

  function logout() {
    setUser(null)
  }

  async function updateProfile(name: string, email: string) {
    const updated = await authApi.updateProfile(name, email)
    setUser(updated)
  }

  return (
    <AuthContext.Provider value={{ user, login, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  )
}
