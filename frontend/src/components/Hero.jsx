import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Search, ArrowRight, Megaphone } from 'lucide-react'

export default function Hero() {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()

  function handleSearch(e) {
    e.preventDefault()
    navigate(query ? `/announcements?search=${encodeURIComponent(query)}` : '/announcements')
  }

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary via-primary-dark to-ink">
      {/* Ambient decorative shapes — quiet, not a full illustration */}
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-secondary/20 rounded-full blur-3xl" />
      <div className="absolute bottom-0 -left-24 w-72 h-72 bg-white/10 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-28">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 text-secondary text-sm font-medium mb-6 glass">
            <Megaphone size={16} /> Plateau State University
          </span>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight">
            Department of <span className="text-secondary">Computer Science</span>
          </h1>
          <p className="mt-5 text-lg text-white/80 max-w-xl">
            Stay ahead with real-time announcements, examination schedules, and departmental
            news — all in one place, built for students and staff of PLASU.
          </p>

          <form onSubmit={handleSearch} className="mt-8 flex max-w-xl glass rounded-2xl p-2 shadow-card">
            <div className="flex items-center pl-3 text-white/70">
              <Search size={20} />
            </div>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              type="text"
              placeholder="Search announcements..."
              className="flex-1 bg-transparent px-3 py-2.5 text-white placeholder:text-white/60 outline-none"
            />
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-secondary text-ink font-semibold text-sm hover:bg-secondary-dark transition-colors"
            >
              Search
            </button>
          </form>

          <div className="mt-6 flex flex-wrap gap-3">
            <button
              onClick={() => navigate('/announcements')}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white text-primary font-semibold text-sm hover:shadow-card-hover transition-all"
            >
              Latest Announcements <ArrowRight size={16} />
            </button>
            <button
              onClick={() => navigate('/about')}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-white/30 text-white font-semibold text-sm hover:bg-white/10 transition-colors"
            >
              Explore Department
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
