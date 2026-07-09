import { useEffect, useState } from 'react'
import { Plus, Tag } from 'lucide-react'
import DashboardHeader from '../../components/DashboardHeader'
import Modal from '../../components/Modal'
import { Loader } from '../../components/Loader'
import { categoriesApi } from '../../services/api'
import { useToast } from '../../components/Toast'

export default function Categories() {
  const { showToast } = useToast()
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [modalOpen, setModalOpen] = useState(false)
  const [form, setForm] = useState({ name: '', color: '#0B6E4F' })
  const [saving, setSaving] = useState(false)

  function fetchData() {
    setLoading(true)
    categoriesApi.list().then((res) => setCategories(res.data)).finally(() => setLoading(false))
  }

  useEffect(() => { fetchData() }, [])

  async function handleSave(e) {
    e.preventDefault()
    setSaving(true)
    try {
      await categoriesApi.create(form)
      showToast('Category created', 'success')
      setModalOpen(false)
      setForm({ name: '', color: '#0B6E4F' })
      fetchData()
    } catch (err) {
      showToast(err.message, 'error')
    } finally {
      setSaving(false)
    }
  }

  if (loading) return <Loader label="Loading categories..." />

  return (
    <>
      <DashboardHeader title="Categories" subtitle="Organize announcements into the categories students see on the site." />

      <div className="p-6 space-y-6">
        <div className="flex justify-end">
          <button
            onClick={() => setModalOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary text-white font-semibold text-sm hover:bg-primary-dark transition-colors"
          >
            <Plus size={16} /> New Category
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {categories.map((c) => (
            <div key={c.id} className="bg-white rounded-2xl shadow-card p-5 border border-slate-100 flex items-center gap-4">
              <span
                className="w-11 h-11 rounded-xl flex items-center justify-center text-white"
                style={{ backgroundColor: c.color }}
              >
                <Tag size={18} />
              </span>
              <div>
                <div className="font-semibold text-ink text-sm">{c.name}</div>
                <div className="text-xs text-slate-400">{c.announcement_count} announcements</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="New Category"
        footer={
          <>
            <button onClick={() => setModalOpen(false)} className="px-4 py-2 rounded-lg text-sm font-medium text-slate-500 hover:bg-slate-100">Cancel</button>
            <button form="category-form" type="submit" disabled={saving} className="px-4 py-2 rounded-lg text-sm font-semibold bg-primary text-white hover:bg-primary-dark disabled:opacity-60">
              {saving ? 'Saving...' : 'Create Category'}
            </button>
          </>
        }
      >
        <form id="category-form" onSubmit={handleSave} className="space-y-4">
          <input
            required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Category name" className="w-full px-3 py-2.5 rounded-lg bg-slate-50 border border-slate-100 text-sm outline-none"
          />
          <div className="flex items-center gap-3">
            <label className="text-sm text-slate-500">Badge color</label>
            <input
              type="color" value={form.color} onChange={(e) => setForm({ ...form, color: e.target.value })}
              className="w-10 h-10 rounded-lg border border-slate-200"
            />
          </div>
        </form>
      </Modal>
    </>
  )
}
