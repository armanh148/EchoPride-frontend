import React from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import Admin from '../pages/Admin'

export function ProtectedRoute({ children }) {
  const { isAuthenticated } = useAuth()
  if (!isAuthenticated) {
    return <Navigate to="/admin/login" replace />
  }
  return children
}

export function AdminGate() {
  return (
    <ProtectedRoute>
      <Admin />
    </ProtectedRoute>
  )
}
