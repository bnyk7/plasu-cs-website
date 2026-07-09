export default function StatsCard({ icon: Icon, label, value, accent = 'primary' }) {
  const accents = {
    primary: 'bg-primary/10 text-primary',
    secondary: 'bg-secondary/20 text-secondary-dark',
    slate: 'bg-slate-100 text-slate-600',
  }

  return (
    <div className="card-lift bg-white rounded-2xl shadow-card p-6 flex items-center gap-4 border border-slate-100">
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${accents[accent]}`}>
        <Icon size={22} />
      </div>
      <div>
        <div className="font-display font-bold text-2xl text-ink">{value}</div>
        <div className="text-sm text-slate-500">{label}</div>
      </div>
    </div>
  )
}
