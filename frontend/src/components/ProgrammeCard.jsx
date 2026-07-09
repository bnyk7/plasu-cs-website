import { BookOpen, Clock } from 'lucide-react'

export default function ProgrammeCard({ programme }) {
  return (
    <div className="card-lift bg-white rounded-2xl shadow-card p-6 border border-slate-100">
      <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4">
        <BookOpen size={22} />
      </div>
      <h3 className="font-display font-semibold text-lg text-ink">{programme.name}</h3>
      <p className="mt-2 text-sm text-slate-500">{programme.description}</p>
      <div className="mt-4 flex items-center gap-1 text-xs text-slate-400">
        <Clock size={13} /> {programme.duration}
      </div>
    </div>
  )
}
