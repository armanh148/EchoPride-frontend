import React, { createContext, useContext, useState } from 'react'

const AuthContext = createContext(null)

const STORAGE_KEY = 'echopride_admin_auth'

export const ADMIN_CREDENTIALS = {
  identifiers: ['admin@echopride.com', 'admin'],
  password: 'admin123',
}

export function AuthProvider({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    try {
      return localStorage.getItem(STORAGE_KEY) === 'true'
    } catch {
      return false
    }
  })

  const login = (identifier, password) => {
    const valid =
      ADMIN_CREDENTIALS.identifiers.includes(identifier.trim().toLowerCase()) &&
      password === ADMIN_CREDENTIALS.password
    if (!valid) return { ok: false }
    setIsAuthenticated(true)
    try {
      localStorage.setItem(STORAGE_KEY, 'true')
    } catch {
      /* ignore storage errors */
    }
    return { ok: true }
  }

  const logout = () => {
    setIsAuthenticated(false)
    try {
      localStorage.removeItem(STORAGE_KEY)
    } catch {
      /* ignore storage errors */
    }
  }

  const value = { isAuthenticated, login, logout }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const useAuth = () => useContext(AuthContext)
