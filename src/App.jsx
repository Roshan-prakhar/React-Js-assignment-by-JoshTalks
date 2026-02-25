import { Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import Login from './pages/Login'
import List from './pages/List'
import Details from './pages/Details'
import PhotoResult from './pages/PhotoResult'
import { useAuth } from './context/AuthContext'

function AppContent() {
  const { isAuthenticated } = useAuth()

  return (
    <div className="App">
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route 
          path="/list" 
          element={isAuthenticated ? <List /> : <Navigate to="/login" />} 
        />
        <Route 
          path="/details/:id" 
          element={isAuthenticated ? <Details /> : <Navigate to="/login" />} 
        />
        <Route 
          path="/photo-result" 
          element={isAuthenticated ? <PhotoResult /> : <Navigate to="/login" />} 
        />
        <Route path="/" element={<Navigate to="/login" />} />
      </Routes>
    </div>
  )
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  )
}

export default App
