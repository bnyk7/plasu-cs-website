// Priority badge styling — kept in one place so cards, dashboard tables,
// and detail pages all render the same colors for the same priority.
export const PRIORITY_STYLES = {
  low:      { label: 'Low',      classes: 'bg-slate-100 text-slate-700' },
  medium:   { label: 'Medium',   classes: 'bg-blue-100 text-blue-700' },
  high:     { label: 'High',     classes: 'bg-amber-100 text-amber-800' },
  critical: { label: 'Critical', classes: 'bg-red-100 text-red-700' },
}

export const CATEGORY_FALLBACK_COLOR = '#0B6E4F'

export function formatDate(dateString) {
  if (!dateString) return ''
  return new Date(dateString).toLocaleDateString('en-NG', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

export function timeAgo(dateString) {
  const seconds = Math.floor((new Date() - new Date(dateString)) / 1000)
  const intervals = [
    ['year', 31536000], ['month', 2592000], ['week', 604800],
    ['day', 86400], ['hour', 3600], ['minute', 60],
  ]
  for (const [unit, secs] of intervals) {
    const count = Math.floor(seconds / secs)
    if (count >= 1) return `${count} ${unit}${count > 1 ? 's' : ''} ago`
  }
  return 'Just now'
}
