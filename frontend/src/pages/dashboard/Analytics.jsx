import { useEffect, useState } from 'react'
import DashboardHeader from '../../components/DashboardHeader'
import { Loader } from '../../components/Loader'
import { announcementsApi, categoriesApi } from '../../services/api'

export default function Analytics() {
  const [items, setItems] = useState([])
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([announcementsApi.list({ per_page: 50 }), categoriesApi.list()])
      .then(([a, c]) => { setItems(a.data.items); setCategories(c.data) })
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <Loader label="Crunching analytics..." />

  const maxViews = Math.max(1, ...items.map((a) => a.views || 0))
  const topViewed = [...items].sort((a, b) => (b.views || 0) - (a.views || 0)).slice(0, 8)
  const maxCategoryCount = Math.max(1, ...categories.map((c) => c.announcement_count))

  return (
    <>
      <DashboardHeader title="Analytics" subtitle="A quick look at engagement across published announcements." />

      <div className="p-6 space-y-6">
        <div className="bg-white rounded-2xl shadow-card border border-slate-100 p-6">
          <h3 className="font-display font-semibold mb-6">Most Viewed Announcements</h3>
          <div className="space-y-4">
            {topViewed.map((a) => (
              <div key={a.id}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="truncate max-w-xs text-ink">{a.title}</span>
                  <span className="text-slate-400">{a.views} views</span>
                </div>
                <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                  <div
                    className="h-full bg-primary rounded-full transition-all"
                    style={{ width: `${((a.views || 0) / maxViews) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-card border border-slate-100 p-6">
          <h3 className="font-display font-semibold mb-6">Announcements by Category</h3>
          <div className="space-y-4">
            {categories.map((c) => (
              <div key={c.id}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-ink">{c.name}</span>
                  <span className="text-slate-400">{c.announcement_count}</span>
                </div>
                <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all"
                    style={{ width: `${(c.announcement_count / maxCategoryCount) * 100}%`, backgroundColor: c.color }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}
