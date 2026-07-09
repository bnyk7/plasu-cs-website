import { Link } from 'react-router-dom'
import { Home } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4">
      <h1 className="font-display text-7xl font-bold text-primary">404</h1>
      <p className="mt-3 text-xl font-semibold text-ink">Page not found</p>
      <p className="mt-2 text-slate-500 max-w-md">
        The page you're looking for doesn't exist or may have been moved.
      </p>
      <Link
        to="/"
        className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-white font-semibold text-sm hover:bg-primary-dark transition-colors"
      >
        <Home size={16} /> Back to Home
      </Link>
    </div>
  )
}
