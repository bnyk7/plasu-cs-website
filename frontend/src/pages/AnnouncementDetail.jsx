import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Calendar, Eye, ArrowLeft } from 'lucide-react'
import Breadcrumb from '../components/Breadcrumb'
import { Loader } from '../components/Loader'
import { PRIORITY_STYLES, formatDate } from '../utils/constants'
import { announcementsApi } from '../services/api'

export default function AnnouncementDetail() {
  const { slug } = useParams()
  const [announcement, setAnnouncement] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    setLoading(true)
    announcementsApi
      .getBySlug(slug)
      .then((res) => setAnnouncement(res.data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [slug])

  if (loading) return <Loader label="Loading announcement..." />

  if (error || !announcement) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-24 text-center">
        <h1 className="font-display text-2xl font-semibold text-ink mb-2">Announcement not found</h1>
        <p className="text-slate-500 mb-6">{error || 'This announcement may have been removed or expired.'}</p>
        <Link to="/announcements" className="inline-flex items-center gap-2 text-primary font-medium">
          <ArrowLeft size={16} /> Back to announcements
        </Link>
      </div>
    )
  }

  const priority = PRIORITY_STYLES[announcement.priority] || PRIORITY_STYLES.medium

  return (
    <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Breadcrumb items={[{ label: 'Announcements', to: '/announcements' }, { label: announcement.title }]} />

      <div className="flex flex-wrap items-center gap-3 mb-4">
        <span
          className="text-xs font-semibold px-3 py-1 rounded-full text-white"
          style={{ backgroundColor: announcement.category_color }}
        >
          {announcement.category_name}
        </span>
        <span className={`text-xs font-semibold px-3 py-1 rounded-full ${priority.classes}`}>
          {priority.label} Priority
        </span>
      </div>

      <h1 className="font-display text-3xl sm:text-4xl font-bold text-ink leading-tight">{announcement.title}</h1>

      <div className="flex items-center gap-4 text-sm text-slate-500 mt-4 pb-6 border-b border-slate-100">
        <span className="flex items-center gap-1"><Calendar size={14} /> {formatDate(announcement.publish_date)}</span>
        <span className="flex items-center gap-1"><Eye size={14} /> {announcement.views} views</span>
        <span>By {announcement.author_name}</span>
      </div>

      {announcement.image && (
        <img src={announcement.image} alt={announcement.title} className="w-full rounded-2xl my-8 object-cover max-h-96" />
      )}

      <div
        className="prose prose-slate max-w-none mt-6 text-slate-700 leading-relaxed"
        dangerouslySetInnerHTML={{ __html: announcement.content }}
      />

      <Link to="/announcements" className="mt-10 inline-flex items-center gap-2 text-primary font-medium">
        <ArrowLeft size={16} /> Back to all announcements
      </Link>
    </article>
  )
}
