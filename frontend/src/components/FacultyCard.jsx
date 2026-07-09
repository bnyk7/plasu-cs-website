import { Mail } from 'lucide-react'

export default function FacultyCard({ staff }) {
  return (
    <div className="card-lift bg-white rounded-2xl shadow-card p-6 text-center border border-slate-100">
      <img
        src={staff.avatar || 'https://ui-avatars.com/api/?background=0B6E4F&color=fff&name=' + encodeURIComponent(staff.name)}
        alt={staff.name}
        className="w-24 h-24 rounded-full mx-auto object-cover ring-4 ring-primary/10"
      />
      <h3 className="mt-4 font-display font-semibold text-ink">{staff.name}</h3>
      <p className="text-sm text-primary font-medium">{staff.title}</p>
      <p className="text-xs text-slate-500 mt-1">{staff.specialty}</p>
      {staff.email && (
        <a href={`mailto:${staff.email}`} className="mt-3 inline-flex items-center gap-1 text-xs text-slate-500 hover:text-primary">
          <Mail size={13} /> {staff.email}
        </a>
      )}
    </div>
  )
}
