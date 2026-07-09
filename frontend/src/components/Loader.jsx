export function Loader({ label = 'Loading...' }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 gap-3">
      <div className="w-10 h-10 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
      <p className="text-sm text-slate-500">{label}</p>
    </div>
  )
}

export function CardSkeleton() {
  return (
    <div className="bg-white rounded-2xl shadow-card overflow-hidden border border-slate-100">
      <div className="skeleton h-44 w-full rounded-none" />
      <div className="p-5 space-y-3">
        <div className="skeleton h-4 w-1/3" />
        <div className="skeleton h-5 w-full" />
        <div className="skeleton h-4 w-2/3" />
      </div>
    </div>
  )
}

export function CardSkeletonGrid({ count = 6 }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {Array.from({ length: count }).map((_, i) => <CardSkeleton key={i} />)}
    </div>
  )
}
