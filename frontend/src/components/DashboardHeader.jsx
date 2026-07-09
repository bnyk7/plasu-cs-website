import { Bell } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

export default function DashboardHeader({ title, subtitle }) {
  const { user } = useAuth()

  return (
    <header className="flex items-center justify-between bg-white border-b border-slate-100 px-6 py-4 glass sticky top-0 z-10">
      <div>
        <h1 className="font-display font-semibold text-xl text-ink">{title}</h1>
        {subtitle && <p className="text-sm text-slate-500">{subtitle}</p>}
      </div>
      <div className="flex items-center gap-4">
        <button className="p-2 rounded-lg hover:bg-slate-100 relative" aria-label="Notifications">
          <Bell size={20} />
        </button>
        <img
          src={`https://ui-avatars.com/api/?background=0B6E4F&color=fff&name=${encodeURIComponent(user?.full_name || 'U')}`}
          alt={user?.full_name}
          className="w-9 h-9 rounded-full"
        />
      </div>
    </header>
  )
}
