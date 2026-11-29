import { useState, useEffect, useCallback } from 'react'
import { authApi } from '../api/client'
import type { User } from '../api/client'

export function useAuth() {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const stored = localStorage.getItem('scaleh_user')
    const token = localStorage.getItem('scaleh_token')
    if (stored && token) {
      try {
        setUser(JSON.parse(stored))
      } catch {
        localStorage.removeItem('scaleh_user')
        localStorage.removeItem('scaleh_token')
      }
    }
    setLoading(false)
  }, [])

  const login = useCallback(async (email: string, password: string) => {
    const res = await authApi.login(email, password)
    const { user: u, token } = res.data
    localStorage.setItem('scaleh_token', token)
    localStorage.setItem('scaleh_user', JSON.stringify(u))
    setUser(u)
    return u
  }, [])

  const logout = useCallback(async () => {
    try {
      await authApi.logout()
    } catch {
      /* ignore */
    }
    localStorage.removeItem('scaleh_token')
    localStorage.removeItem('scaleh_user')
    setUser(null)
    window.location.href = '/login'
  }, [])

  return {
    user,
    loading,
    login,
    logout,
    isAuthenticated: !!user,
    isAdmin: !!user?.is_admin,
  }
}
