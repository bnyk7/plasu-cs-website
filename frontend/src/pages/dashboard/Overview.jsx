import { useEffect, useState } from 'react'
import { Megaphone, Eye, AlertTriangle, Tag } from 'lucide-react'
import DashboardHeader from '../../components/DashboardHeader'
import StatsCard from '../../components/StatsCard'
import { Loader } from '../../components/Loader'
import { formatDate } from '../../utils/constants'
import { announcementsApi, categoriesApi } from '../../services/api'
import { useAuth } from '../../context/AuthContext'

export default function Overview() {
  const { user } = useAuth()
  const [items, setItems] = useState([])
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([
      announcementsApi.list({ per_page: 5 }),
      categoriesApi.list(),
    ])
      .then(([announcementsRes, categoriesRes]) => {
        setItems(announcementsRes.data.items)
        setCategories(categoriesRes.data)
      })
      .finally(() => setLoading(false))
  }, [])

  const totalViews = items.reduce((sum, a) => sum + (a.views || 0), 0)
  const criticalCount = items.filter((a) => a.priority === 'critical').length

  if (loading) return <Loader label="Loading dashboard..." />

  return (
    <>
      <DashboardHeader title={`Welcome, ${user?.full_name?.split(' ')[0] || 'Staff'}`} subtitle="Here's what's happening in the department today." />

      <div className="p-6 space-y-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatsCard icon={Megaphone} label="Published Announcements" value={items.length} accent="primary" />
          <StatsCard icon={Eye} label="Total Views (recent)" value={totalViews} accent="secondary" />
          <StatsCard icon={AlertTriangle} label="Critical Priority" value={criticalCount} accent="primary" />
          <StatsCard icon={Tag} label="Categories" value={categories.length} accent="secondary" />
        </div>

        <div className="bg-white rounded-2xl shadow-card border border-slate-100 overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100 font-display font-semibold">Recent Announcements</div>
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-slate-500 text-left">
              <tr>
                <th className="px-6 py-3 font-medium">Title</th>
                <th className="px-6 py-3 font-medium">Category</th>
                <th className="px-6 py-3 font-medium">Priority</th>
                <th className="px-6 py-3 font-medium">Published</th>
              </tr>
            </thead>
            <tbody>
              {items.map((a) => (
                <tr key={a.id} className="border-t border-slate-100">
                  <td className="px-6 py-3 font-medium text-ink">{a.title}</td>
                  <td className="px-6 py-3">{a.category_name}</td>
                  <td className="px-6 py-3 capitalize">{a.priority}</td>
                  <td className="px-6 py-3 text-slate-500">{formatDate(a.publish_date)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  )
}
