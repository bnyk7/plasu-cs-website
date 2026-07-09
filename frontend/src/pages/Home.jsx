import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Megaphone, Users, BookOpen, Award, ArrowRight, CalendarClock } from 'lucide-react'
import Hero from '../components/Hero'
import StatsCard from '../components/StatsCard'
import AnnouncementCard from '../components/AnnouncementCard'
import { CardSkeletonGrid } from '../components/Loader'
import { announcementsApi } from '../services/api'

export default function Home() {
  const [announcements, setAnnouncements] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    announcementsApi
      .list({ per_page: 3 })
      .then((res) => setAnnouncements(res.data.items))
      .catch(() => setAnnouncements([]))
      .finally(() => setLoading(false))
  }, [])

  return (
    <>
      <Hero />

      {/* Statistics */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-14 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          <StatsCard icon={Users} label="Registered Students" value="1,240+" accent="primary" />
          <StatsCard icon={BookOpen} label="Academic Programmes" value="4" accent="secondary" />
          <StatsCard icon={Megaphone} label="Announcements This Year" value="86" accent="primary" />
          <StatsCard icon={Award} label="Years of Excellence" value="18" accent="secondary" />
        </div>
      </section>

      {/* Latest Announcements */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex items-end justify-between mb-8">
          <div>
            <span className="text-sm font-semibold text-primary uppercase tracking-wide">Stay Updated</span>
            <h2 className="font-display text-3xl font-bold text-ink mt-1">Latest Announcements</h2>
          </div>
          <Link to="/announcements" className="hidden sm:flex items-center gap-1 text-primary font-medium text-sm hover:gap-2 transition-all">
            View all <ArrowRight size={16} />
          </Link>
        </div>

        {loading ? (
          <CardSkeletonGrid count={3} />
        ) : announcements.length === 0 ? (
          <p className="text-slate-500 text-center py-10">No announcements published yet. Check back soon.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {announcements.map((a) => <AnnouncementCard key={a.id} announcement={a} />)}
          </div>
        )}
      </section>

      {/* Quick Links */}
      <section className="bg-white border-y border-slate-100 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-bold text-ink mb-10 text-center">Quick Links</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              { icon: BookOpen, title: 'Academic Programmes', desc: 'Explore our BSc, MSc, and PhD offerings', to: '/programmes' },
              { icon: Users, title: 'Staff Directory', desc: 'Meet our lecturers and researchers', to: '/staff' },
              { icon: CalendarClock, title: 'Department News', desc: 'Events, seminars, and conferences', to: '/announcements' },
            ].map((item) => (
              <Link key={item.title} to={item.to} className="card-lift group bg-surface rounded-2xl p-6 border border-slate-100">
                <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white transition-colors">
                  <item.icon size={22} />
                </div>
                <h3 className="font-display font-semibold text-lg text-ink">{item.title}</h3>
                <p className="text-sm text-slate-500 mt-1">{item.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
