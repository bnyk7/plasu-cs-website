import { createContext, useContext, useState, useEffect } from 'react'
import { authApi } from '../services/api'

const AuthContext = createContext(null)

const STORAGE_KEY = 'plasu_cs_user'

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  // Rehydrate from localStorage on refresh. The PHP session cookie is the
  // real source of truth for the backend; this just avoids a UI flash.
  useEffect(() => {
    const cached = localStorage.getItem(STORAGE_KEY)
    if (cached) {
      try {
        setUser(JSON.parse(cached))
      } catch {
        localStorage.removeItem(STORAGE_KEY)
      }
    }
    setLoading(false)
  }, [])

  async function login(username, password) {
    const res = await authApi.login(username, password)
    setUser(res.data)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(res.data))
    return res.data
  }

  async function logout() {
    try {
      await authApi.logout()
    } finally {
      setUser(null)
      localStorage.removeItem(STORAGE_KEY)
    }
  }

  function hasRole(...roles) {
    return !!user && roles.includes(user.role)
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, hasRole }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within an AuthProvider')
  return ctx
}
