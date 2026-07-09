import { Link } from 'react-router-dom'
import { Calendar, Eye } from 'lucide-react'
import { PRIORITY_STYLES, formatDate } from '../utils/constants'

export default function AnnouncementCard({ announcement }) {
  const priority = PRIORITY_STYLES[announcement.priority] || PRIORITY_STYLES.medium

  return (
    <Link
      to={`/announcements/${announcement.slug}`}
      className="card-lift group flex flex-col bg-white rounded-2xl shadow-card overflow-hidden border border-slate-100"
    >
      <div className="relative h-44 bg-slate-100 overflow-hidden">
        {announcement.image ? (
          <img
            src={announcement.image}
            alt={announcement.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div
            className="w-full h-full flex items-center justify-center text-white text-3xl font-display font-bold"
            style={{ background: announcement.category_color || '#0B6E4F' }}
          >
            {announcement.category_name?.[0] ?? 'CS'}
          </div>
        )}
        <span
          className="absolute top-3 left-3 text-xs font-semibold px-2.5 py-1 rounded-full text-white"
          style={{ backgroundColor: announcement.category_color || '#0B6E4F' }}
        >
          {announcement.category_name}
        </span>
      </div>

      <div className="p-5 flex flex-col flex-1">
        <div className="flex items-center justify-between mb-2">
          <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${priority.classes}`}>
            {priority.label} Priority
          </span>
          <span className="flex items-center gap-1 text-xs text-slate-400">
            <Eye size={13} /> {announcement.views ?? 0}
          </span>
        </div>

        <h3 className="font-display font-semibold text-lg text-ink leading-snug group-hover:text-primary transition-colors">
          {announcement.title}
        </h3>
        <p className="mt-2 text-sm text-slate-500 line-clamp-2">{announcement.description}</p>

        <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400">
          <span className="flex items-center gap-1">
            <Calendar size={13} /> {formatDate(announcement.publish_date)}
          </span>
          <span>{announcement.author_name}</span>
        </div>
      </div>
    </Link>
  )
}
