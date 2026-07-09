import { useEffect, useState } from 'react'
import Breadcrumb from '../components/Breadcrumb'
import { CardSkeletonGrid } from '../components/Loader'
import api from '../services/api'

export default function Gallery() {
  const [images, setImages] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Gallery follows the same REST pattern as announcements/categories;
    // add a backend/api/gallery.php endpoint to back this with real data.
    api.get('/gallery.php').then((res) => setImages(res.data)).catch(() => setImages([])).finally(() => setLoading(false))
  }, [])

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Breadcrumb items={[{ label: 'Gallery' }]} />
      <div className="mb-10">
        <span className="text-sm font-semibold text-primary uppercase tracking-wide">Moments</span>
        <h1 className="font-display text-4xl font-bold text-ink mt-2">Gallery</h1>
        <p className="text-slate-500 mt-2">Snapshots from departmental events, conferences, and orientations.</p>
      </div>

      {loading ? (
        <CardSkeletonGrid count={6} />
      ) : images.length === 0 ? (
        <p className="text-slate-500 text-center py-16">No gallery images have been uploaded yet.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((img) => (
            <div key={img.id} className="card-lift rounded-2xl overflow-hidden shadow-card border border-slate-100">
              <img src={img.image} alt={img.title} className="w-full h-56 object-cover" />
              <div className="p-4">
                <h3 className="font-display font-semibold text-ink">{img.title}</h3>
                <p className="text-sm text-slate-500 mt-1">{img.caption}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
