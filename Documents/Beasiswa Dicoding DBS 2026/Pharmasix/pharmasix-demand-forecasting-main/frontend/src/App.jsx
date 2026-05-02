import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from './context/AuthContext'
import Login       from './pages/Login'
import Register    from './pages/Register'
import Dashboard   from './pages/Dashboard'
import Stock       from './pages/Stock'
import Prediction  from './pages/Prediction'
import Reports     from './pages/Reports'
import Trend       from './pages/Trend'
import Expiry      from './pages/Expiry'
import Settings    from './pages/Settings'
import NotFound    from './pages/NotFound'

function PrivateRoute({ children }) {
  const { user } = useAuth()
  return user ? children : <Navigate to="/login" replace />
}

export default function App() {
  return (
    <Routes>
      <Route path="/login"      element={<Login />} />
      <Route path="/register"   element={<Register />} />
      <Route path="/"           element={<PrivateRoute><Dashboard /></PrivateRoute>} />
      <Route path="/stock"      element={<PrivateRoute><Stock /></PrivateRoute>} />
      <Route path="/prediction" element={<PrivateRoute><Prediction /></PrivateRoute>} />
      <Route path="/reports"    element={<PrivateRoute><Reports /></PrivateRoute>} />
      <Route path="/trend"      element={<PrivateRoute><Trend /></PrivateRoute>} />
      <Route path="/expiry"     element={<PrivateRoute><Expiry /></PrivateRoute>} />
      <Route path="/settings"   element={<PrivateRoute><Settings /></PrivateRoute>} />
      <Route path="*"           element={<NotFound />} />
    </Routes>
  )
}