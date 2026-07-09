import { Search } from 'lucide-react'

export default function SearchBar({ search, onSearchChange, category, onCategoryChange, priority, onPriorityChange, categories = [] }) {
  return (
    <div className="bg-white rounded-2xl shadow-card p-4 border border-slate-100 flex flex-col md:flex-row gap-3">
      <div className="flex-1 flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-50 border border-slate-100">
        <Search size={18} className="text-slate-400" />
        <input
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search announcements..."
          className="flex-1 bg-transparent outline-none text-sm"
        />
      </div>

      <select
        value={category}
        onChange={(e) => onCategoryChange(e.target.value)}
        className="px-3 py-2 rounded-xl bg-slate-50 border border-slate-100 text-sm outline-none"
      >
        <option value="">All Categories</option>
        {categories.map((c) => (
          <option key={c.slug} value={c.slug}>{c.name}</option>
        ))}
      </select>

      <select
        value={priority}
        onChange={(e) => onPriorityChange(e.target.value)}
        className="px-3 py-2 rounded-xl bg-slate-50 border border-slate-100 text-sm outline-none"
      >
        <option value="">All Priorities</option>
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
        <option value="critical">Critical</option>
      </select>
    </div>
  )
}
