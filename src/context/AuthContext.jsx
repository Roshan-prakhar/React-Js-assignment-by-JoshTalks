import { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext()

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [userData, setUserData] = useState(null)

  useEffect(() => {
    const token = localStorage.getItem('authToken')
    if (token) {
      setIsAuthenticated(true)
    }
  }, [])

  const login = (username, password) => {
    if (username === 'testuser' && password === 'Test123') {
      setIsAuthenticated(true)
      localStorage.setItem('authToken', 'dummy-token')
      return true
    }
    return false
  }

  const logout = () => {
    setIsAuthenticated(false)
    setUserData(null)
    localStorage.removeItem('authToken')
  }

  const value = {
    isAuthenticated,
    userData,
    login,
    logout
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}
