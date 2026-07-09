import { Routes, Route, Navigate } from 'react-router-dom'
import { ToastProvider } from './components/Toast'
import { useAuth } from './context/AuthContext'

import MainLayout from './layouts/MainLayout'
import DashboardLayout from './layouts/DashboardLayout'

import Home from './pages/Home'
import About from './pages/About'
import Announcements from './pages/Announcements'
import AnnouncementDetail from './pages/AnnouncementDetail'
import Staff from './pages/Staff'
import Programmes from './pages/Programmes'
import Gallery from './pages/Gallery'
import Contact from './pages/Contact'
import Login from './pages/Login'
import NotFound from './pages/NotFound'

import Overview from './pages/dashboard/Overview'
import ManageAnnouncements from './pages/dashboard/ManageAnnouncements'
import Categories from './pages/dashboard/Categories'
import Users from './pages/dashboard/Users'
import Analytics from './pages/dashboard/Analytics'
import Settings from './pages/dashboard/Settings'

/**
 * Guards the Users route: only admins may manage staff accounts.
 * Editors/viewers who navigate here directly are redirected to the overview.
 */
function AdminRoute({ children }) {
  const { hasRole } = useAuth()
  return hasRole('admin') ? children : <Navigate to="/dashboard" replace />
}

export default function App() {
  return (
    <ToastProvider>
      <Routes>
        {/* Public site */}
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/announcements" element={<Announcements />} />
          <Route path="/announcements/:slug" element={<AnnouncementDetail />} />
          <Route path="/staff" element={<Staff />} />
          <Route path="/programmes" element={<Programmes />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/contact" element={<Contact />} />
        </Route>

        {/* Auth */}
        <Route path="/login" element={<Login />} />

        {/* Admin dashboard — protected inside DashboardLayout */}
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<Overview />} />
          <Route path="announcements" element={<ManageAnnouncements />} />
          <Route path="categories" element={<Categories />} />
          <Route path="users" element={<AdminRoute><Users /></AdminRoute>} />
          <Route path="analytics" element={<Analytics />} />
          <Route path="settings" element={<Settings />} />
        </Route>

        {/* 404 */}
        <Route path="*" element={<MainLayout />}>
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </ToastProvider>
  )
}
