import { NavLink } from 'react-router-dom'
import { LayoutDashboard, Megaphone, Users, Tag, BarChart3, Settings, LogOut, GraduationCap } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

export default function Sidebar() {
  const { user, logout, hasRole } = useAuth()

  const links = [
    { to: '/dashboard', label: 'Overview', icon: LayoutDashboard, end: true },
    { to: '/dashboard/announcements', label: 'Announcements', icon: Megaphone },
    { to: '/dashboard/categories', label: 'Categories', icon: Tag },
    ...(hasRole('admin') ? [{ to: '/dashboard/users', label: 'Users', icon: Users }] : []),
    { to: '/dashboard/analytics', label: 'Analytics', icon: BarChart3 },
    { to: '/dashboard/settings', label: 'Profile Settings', icon: Settings },
  ]

  return (
    <aside className="w-64 shrink-0 bg-ink text-white/80 min-h-screen flex flex-col">
      <div className="flex items-center gap-2 px-5 py-5 border-b border-white/10">
        <span className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center">
          <GraduationCap size={18} />
        </span>
        <div className="leading-tight">
          <div className="font-display font-semibold text-white text-sm">PLASU CS</div>
          <div className="text-xs text-white/50">Admin Dashboard</div>
        </div>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-1">
        {links.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                isActive ? 'bg-primary text-white' : 'hover:bg-white/5'
              }`
            }
          >
            <Icon size={18} /> {label}
          </NavLink>
        ))}
      </nav>

      <div className="px-3 py-4 border-t border-white/10">
        <div className="px-3 py-2 mb-2 text-xs text-white/50">
          Signed in as <span className="text-white">{user?.full_name}</span> · {user?.role}
        </div>
        <button
          onClick={logout}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-red-300 hover:bg-white/5"
        >
          <LogOut size={18} /> Logout
        </button>
      </div>
    </aside>
  )
}
