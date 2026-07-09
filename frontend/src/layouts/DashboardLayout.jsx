import { Navigate, Outlet } from 'react-router-dom'
import Sidebar from '../components/Sidebar'
import { useAuth } from '../context/AuthContext'
import { Loader } from '../components/Loader'

export default function DashboardLayout() {
  const { user, loading } = useAuth()

  if (loading) return <Loader label="Checking your session..." />

  // Unauthorized users must never reach dashboard pages.
  if (!user) return <Navigate to="/login" replace />

  return (
    <div className="flex bg-surface min-h-screen">
      <Sidebar />
      <div className="flex-1 min-w-0">
        <Outlet />
      </div>
    </div>
  )
}
