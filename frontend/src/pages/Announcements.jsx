import { useEffect, useState, useCallback } from 'react'
import { useSearchParams } from 'react-router-dom'
import Breadcrumb from '../components/Breadcrumb'
import SearchBar from '../components/SearchBar'
import AnnouncementCard from '../components/AnnouncementCard'
import Pagination from '../components/Pagination'
import { CardSkeletonGrid } from '../components/Loader'
import { announcementsApi, categoriesApi } from '../services/api'

/**
 * Static fallback announcements, used only if the PHP/MySQL backend is
 * unreachable (e.g. while developing the frontend before the API is
 * running). Shaped to match exactly what /api/announcements.php returns,
 * so AnnouncementCard needs no special-casing. Once your backend is live
 * this data is never touched -- real announcements always take priority.
 */
const FALLBACK_CATEGORIES = [
  { id: 1, name: 'General', slug: 'general', color: '#0B6E4F' },
  { id: 2, name: 'Academic', slug: 'academic', color: '#1D4ED8' },
  { id: 3, name: 'Examination', slug: 'examination', color: '#B91C1C' },
  { id: 4, name: 'Admission', slug: 'admission', color: '#7C3AED' },
  { id: 5, name: 'Seminar', slug: 'seminar', color: '#0891B2' },
  { id: 6, name: 'Conference', slug: 'conference', color: '#C2410C' },
  { id: 7, name: 'SIWES', slug: 'siwes', color: '#059669' },
  { id: 8, name: 'Scholarship', slug: 'scholarship', color: '#CA8A04' },
  { id: 9, name: 'Internship', slug: 'internship', color: '#4338CA' },
  { id: 10, name: 'Urgent', slug: 'urgent', color: '#DC2626' },
]

const FALLBACK_ANNOUNCEMENTS = [
  {
    id: 1,
    title: 'Second Semester Examination Timetable Released',
    slug: 'second-semester-exam-timetable-released',
    description: 'The examination timetable for the 2025/2026 second semester has been released. All students are advised to check their respective levels.',
    priority: 'high',
    image: null,
    publish_date: '2026-06-20 09:00:00',
    views: 214,
    category_name: 'Examination',
    category_slug: 'examination',
    category_color: '#B91C1C',
    author_name: 'Dr. Amina Yusuf',
  },
  {
    id: 2,
    title: 'SIWES Placement Orientation for 300 Level Students',
    slug: 'siwes-placement-orientation-300-level',
    description: 'All 300 Level students are required to attend the mandatory SIWES orientation ahead of industrial attachment placement.',
    priority: 'medium',
    image: null,
    publish_date: '2026-06-25 10:00:00',
    views: 98,
    category_name: 'SIWES',
    category_slug: 'siwes',
    category_color: '#059669',
    author_name: 'Mr. Daniel Pwajok',
  },
  {
    id: 3,
    title: 'Call for Papers: 5th PLASU Computing and Innovation Conference',
    slug: 'call-for-papers-5th-plasu-computing-conference',
    description: 'The department invites staff and postgraduate students to submit papers for the upcoming Computing and Innovation Conference.',
    priority: 'medium',
    image: null,
    publish_date: '2026-07-01 08:00:00',
    views: 76,
    category_name: 'Conference',
    category_slug: 'conference',
    category_color: '#C2410C',
    author_name: 'Dr. Amina Yusuf',
  },
  {
    id: 4,
    title: 'Postgraduate Scholarship Applications Now Open',
    slug: 'postgraduate-scholarship-applications-open',
    description: "Outstanding final year students are encouraged to apply for the departmental postgraduate scholarship scheme.",
    priority: 'medium',
    image: null,
    publish_date: '2026-06-28 12:00:00',
    views: 152,
    category_name: 'Scholarship',
    category_slug: 'scholarship',
    category_color: '#CA8A04',
    author_name: 'Mr. Daniel Pwajok',
  },
  {
    id: 5,
    title: 'URGENT: Change of Venue for CSC 401 Lecture',
    slug: 'urgent-change-venue-csc-401-lecture',
    description: 'The CSC 401 lecture scheduled for this week has been moved to the New Auditorium due to renovation works.',
    priority: 'critical',
    image: null,
    publish_date: '2026-07-05 07:30:00',
    views: 301,
    category_name: 'Urgent',
    category_slug: 'urgent',
    category_color: '#DC2626',
    author_name: 'Dr. Amina Yusuf',
  },
  {
    id: 6,
    title: '2026/2027 Admission Screening Exercise Schedule',
    slug: 'admission-screening-schedule-2026-2027',
    description: 'Newly admitted students into the Computer Science programme are to participate in the department screening exercise.',
    priority: 'high',
    image: null,
    publish_date: '2026-07-03 09:00:00',
    views: 187,
    category_name: 'Admission',
    category_slug: 'admission',
    category_color: '#7C3AED',
    author_name: 'Dr. Amina Yusuf',
  },
  {
    id: 7,
    title: 'Departmental Seminar Series: Machine Learning in Practice',
    slug: 'departmental-seminar-machine-learning-in-practice',
    description: 'Join us for a seminar exploring practical applications of machine learning in industry and research.',
    priority: 'low',
    image: null,
    publish_date: '2026-06-15 14:00:00',
    views: 64,
    category_name: 'Seminar',
    category_slug: 'seminar',
    category_color: '#0891B2',
    author_name: 'Miss Grace Bot',
  },
  {
    id: 8,
    title: 'Internship Opportunities with Leading Tech Firms',
    slug: 'internship-opportunities-leading-tech-firms',
    description: 'The department has partnered with several tech companies to offer internship placements for penultimate year students.',
    priority: 'medium',
    image: null,
    publish_date: '2026-06-10 11:00:00',
    views: 133,
    category_name: 'Internship',
    category_slug: 'internship',
    category_color: '#4338CA',
    author_name: 'Mr. Daniel Pwajok',
  },
  {
    id: 9,
    title: 'General Notice: Resumption Date for New Session',
    slug: 'general-notice-resumption-date-new-session',
    description: 'All students are to note the official resumption date for the upcoming academic session as approved by Senate.',
    priority: 'low',
    image: null,
    publish_date: '2026-06-05 09:00:00',
    views: 240,
    category_name: 'General',
    category_slug: 'general',
    category_color: '#0B6E4F',
    author_name: 'Dr. Amina Yusuf',
  },
  {
    id: 10,
    title: 'Academic Advising Sessions for 400 Level Students',
    slug: 'academic-advising-sessions-400-level',
    description: 'Final year students should book a slot with their academic advisers ahead of project defense preparations.',
    priority: 'medium',
    image: null,
    publish_date: '2026-06-02 10:00:00',
    views: 89,
    category_name: 'Academic',
    category_slug: 'academic',
    category_color: '#1D4ED8',
    author_name: 'Miss Grace Bot',
  },
]

function filterFallback({ search, category, priority, page, perPage }) {
  let results = FALLBACK_ANNOUNCEMENTS

  if (search) {
    const q = search.toLowerCase()
    results = results.filter(
      (a) => a.title.toLowerCase().includes(q) || a.description.toLowerCase().includes(q)
    )
  }
  if (category) {
    results = results.filter((a) => a.category_slug === category)
  }
  if (priority) {
    results = results.filter((a) => a.priority === priority)
  }

  results = [...results].sort((a, b) => new Date(b.publish_date) - new Date(a.publish_date))

  const total = results.length
  const totalPages = Math.max(1, Math.ceil(total / perPage))
  const start = (page - 1) * perPage
  const items = results.slice(start, start + perPage)

  return { items, pagination: { page, per_page: perPage, total, total_pages: totalPages } }
}

export default function Announcements() {
  const [searchParams] = useSearchParams()
  const [items, setItems] = useState([])
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [usingFallback, setUsingFallback] = useState(false)

  const [search, setSearch] = useState(searchParams.get('search') || '')
  const [category, setCategory] = useState('')
  const [priority, setPriority] = useState('')

  useEffect(() => {
    categoriesApi
      .list()
      .then((res) => setCategories(res.data))
      .catch(() => setCategories(FALLBACK_CATEGORIES))
  }, [])

  const fetchAnnouncements = useCallback(() => {
    setLoading(true)
    announcementsApi
      .list({ search, category, priority, page, per_page: 9 })
      .then((res) => {
        setItems(res.data.items)
        setTotalPages(res.data.pagination.total_pages)
        setUsingFallback(false)
      })
      .catch(() => {
        // Backend unreachable -- fall back to static demo data so the page
        // still shows real, filterable content instead of an empty state.
        const fallback = filterFallback({ search, category, priority, page, perPage: 9 })
        setItems(fallback.items)
        setTotalPages(fallback.pagination.total_pages)
        setUsingFallback(true)
      })
      .finally(() => setLoading(false))
  }, [search, category, priority, page])

  useEffect(() => {
    fetchAnnouncements()
  }, [fetchAnnouncements])

  useEffect(() => {
    setPage(1)
  }, [search, category, priority])

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Breadcrumb items={[{ label: 'Announcements' }]} />

      <div className="mb-8">
        <span className="text-sm font-semibold text-primary uppercase tracking-wide">Department News</span>
        <h1 className="font-display text-4xl font-bold text-ink mt-2">Announcements</h1>
        <p className="text-slate-500 mt-2">Examinations, admissions, seminars, and everything in between.</p>
      </div>

      {usingFallback && (
        <div className="mb-6 px-4 py-3 rounded-xl bg-amber-50 text-amber-800 text-sm">
          Showing sample announcements -- couldn't reach the backend API. Start your PHP/MySQL
          server and refresh to see live data.
        </div>
      )}

      <div className="mb-8">
        <SearchBar
          search={search}
          onSearchChange={setSearch}
          category={category}
          onCategoryChange={setCategory}
          priority={priority}
          onPriorityChange={setPriority}
          categories={categories}
        />
      </div>

      {loading ? (
        <CardSkeletonGrid count={9} />
      ) : items.length === 0 ? (
        <p className="text-slate-500 text-center py-16">No announcements match your filters.</p>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((a) => <AnnouncementCard key={a.id} announcement={a} />)}
          </div>
          <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
        </>
      )}
    </div>
  )
}