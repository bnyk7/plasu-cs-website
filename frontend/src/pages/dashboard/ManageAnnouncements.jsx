import { useEffect, useState, useCallback } from 'react'
import { Plus, Pencil, Trash2, Search } from 'lucide-react'
import DashboardHeader from '../../components/DashboardHeader'
import Modal from '../../components/Modal'
import { Loader } from '../../components/Loader'
import Pagination from '../../components/Pagination'
import { PRIORITY_STYLES, formatDate } from '../../utils/constants'
import { announcementsApi, categoriesApi } from '../../services/api'
import { useToast } from '../../components/Toast'
import { useAuth } from '../../context/AuthContext'

const emptyForm = {
  title: '', description: '', content: '', category_id: '', priority: 'medium', status: 'draft',
  publish_date: '', expiry_date: '', image: '',
}

export default function ManageAnnouncements() {
  const { hasRole } = useAuth()
  const { showToast } = useToast()

  const [items, setItems] = useState([])
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [search, setSearch] = useState('')

  const [modalOpen, setModalOpen] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [form, setForm] = useState(emptyForm)
  const [saving, setSaving] = useState(false)

  const [deleteTarget, setDeleteTarget] = useState(null)

  const fetchData = useCallback(() => {
    setLoading(true)
    announcementsApi
      .list({ page, per_page: 8, search })
      .then((res) => {
        setItems(res.data.items)
        setTotalPages(res.data.pagination.total_pages)
      })
      .finally(() => setLoading(false))
  }, [page, search])

  useEffect(() => { fetchData() }, [fetchData])
  useEffect(() => { categoriesApi.list().then((res) => setCategories(res.data)) }, [])

  function openCreate() {
    setEditingId(null)
    setForm(emptyForm)
    setModalOpen(true)
  }

  function openEdit(item) {
    setEditingId(item.id)
    setForm({
      title: item.title,
      description: item.description,
      content: item.content || '',
      category_id: item.category_id || '',
      priority: item.priority,
      status: item.status || 'published',
      publish_date: item.publish_date?.slice(0, 16) || '',
      expiry_date: item.expiry_date?.slice(0, 16) || '',
      image: item.image || '',
    })
    setModalOpen(true)
  }

  async function handleSave(e) {
    e.preventDefault()
    setSaving(true)
    try {
      if (editingId) {
        await announcementsApi.update(editingId, form)
        showToast('Announcement updated', 'success')
      } else {
        await announcementsApi.create(form)
        showToast('Announcement created', 'success')
      }
      setModalOpen(false)
      fetchData()
    } catch (err) {
      showToast(err.message, 'error')
    } finally {
      setSaving(false)
    }
  }

  async function handleDelete() {
    try {
      await announcementsApi.remove(deleteTarget.id)
      showToast('Announcement deleted', 'success')
      setDeleteTarget(null)
      fetchData()
    } catch (err) {
      showToast(err.message, 'error')
    }
  }

  return (
    <>
      <DashboardHeader title="Manage Announcements" subtitle="Create, edit, and publish departmental announcements." />

      <div className="p-6 space-y-6">
        <div className="flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
          <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white border border-slate-100 max-w-sm">
            <Search size={16} className="text-slate-400" />
            <input
              value={search} onChange={(e) => { setSearch(e.target.value); setPage(1) }}
              placeholder="Search announcements..."
              className="flex-1 bg-transparent outline-none text-sm"
            />
          </div>
          <button
            onClick={openCreate}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary text-white font-semibold text-sm hover:bg-primary-dark transition-colors self-start"
          >
            <Plus size={16} /> New Announcement
          </button>
        </div>

        {loading ? (
          <Loader label="Loading announcements..." />
        ) : (
          <div className="bg-white rounded-2xl shadow-card border border-slate-100 overflow-x-auto">
            <table className="w-full text-sm min-w-[720px]">
              <thead className="bg-slate-50 text-slate-500 text-left">
                <tr>
                  <th className="px-6 py-3 font-medium">Title</th>
                  <th className="px-6 py-3 font-medium">Category</th>
                  <th className="px-6 py-3 font-medium">Priority</th>
                  <th className="px-6 py-3 font-medium">Published</th>
                  <th className="px-6 py-3 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {items.map((a) => {
                  const priority = PRIORITY_STYLES[a.priority] || PRIORITY_STYLES.medium
                  return (
                    <tr key={a.id} className="border-t border-slate-100">
                      <td className="px-6 py-3 font-medium text-ink max-w-xs truncate">{a.title}</td>
                      <td className="px-6 py-3">{a.category_name}</td>
                      <td className="px-6 py-3">
                        <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${priority.classes}`}>{priority.label}</span>
                      </td>
                      <td className="px-6 py-3 text-slate-500">{formatDate(a.publish_date)}</td>
                      <td className="px-6 py-3">
                        <div className="flex justify-end gap-2">
                          <button onClick={() => openEdit(a)} className="p-2 rounded-lg hover:bg-slate-100 text-slate-500" aria-label="Edit">
                            <Pencil size={16} />
                          </button>
                          {hasRole('admin') && (
                            <button onClick={() => setDeleteTarget(a)} className="p-2 rounded-lg hover:bg-red-50 text-red-500" aria-label="Delete">
                              <Trash2 size={16} />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}

        <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
      </div>

      {/* Create / Edit modal */}
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingId ? 'Edit Announcement' : 'New Announcement'}
        footer={
          <>
            <button onClick={() => setModalOpen(false)} className="px-4 py-2 rounded-lg text-sm font-medium text-slate-500 hover:bg-slate-100">
              Cancel
            </button>
            <button
              form="announcement-form" type="submit" disabled={saving}
              className="px-4 py-2 rounded-lg text-sm font-semibold bg-primary text-white hover:bg-primary-dark disabled:opacity-60"
            >
              {saving ? 'Saving...' : 'Save Announcement'}
            </button>
          </>
        }
      >
        <form id="announcement-form" onSubmit={handleSave} className="space-y-4">
          <input
            required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })}
            placeholder="Title" className="w-full px-3 py-2.5 rounded-lg bg-slate-50 border border-slate-100 text-sm outline-none"
          />
          <textarea
            required rows={2} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })}
            placeholder="Short description (shown on cards)" className="w-full px-3 py-2.5 rounded-lg bg-slate-50 border border-slate-100 text-sm outline-none"
          />
          <textarea
            required rows={4} value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })}
            placeholder="Full content (HTML supported)" className="w-full px-3 py-2.5 rounded-lg bg-slate-50 border border-slate-100 text-sm outline-none"
          />

          <div className="grid grid-cols-2 gap-3">
            <select
              required value={form.category_id} onChange={(e) => setForm({ ...form, category_id: e.target.value })}
              className="px-3 py-2.5 rounded-lg bg-slate-50 border border-slate-100 text-sm outline-none"
            >
              <option value="">Select category</option>
              {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>

            <select
              value={form.priority} onChange={(e) => setForm({ ...form, priority: e.target.value })}
              className="px-3 py-2.5 rounded-lg bg-slate-50 border border-slate-100 text-sm outline-none"
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
              <option value="critical">Critical</option>
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <select
              value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}
              className="px-3 py-2.5 rounded-lg bg-slate-50 border border-slate-100 text-sm outline-none"
            >
              <option value="draft">Draft</option>
              <option value="published">Published</option>
              <option value="archived">Archived</option>
            </select>
            <input
              type="datetime-local" value={form.publish_date} onChange={(e) => setForm({ ...form, publish_date: e.target.value })}
              className="px-3 py-2.5 rounded-lg bg-slate-50 border border-slate-100 text-sm outline-none"
            />
          </div>

          <input
            type="datetime-local" value={form.expiry_date} onChange={(e) => setForm({ ...form, expiry_date: e.target.value })}
            placeholder="Expiry date (optional)" className="w-full px-3 py-2.5 rounded-lg bg-slate-50 border border-slate-100 text-sm outline-none"
          />
        </form>
      </Modal>

      {/* Delete confirmation modal */}
      <Modal
        open={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        title="Delete Announcement"
        footer={
          <>
            <button onClick={() => setDeleteTarget(null)} className="px-4 py-2 rounded-lg text-sm font-medium text-slate-500 hover:bg-slate-100">
              Cancel
            </button>
            <button onClick={handleDelete} className="px-4 py-2 rounded-lg text-sm font-semibold bg-red-600 text-white hover:bg-red-700">
              Delete
            </button>
          </>
        }
      >
        <p className="text-sm text-slate-600">
          Are you sure you want to delete <span className="font-semibold">{deleteTarget?.title}</span>?
          This action cannot be undone.
        </p>
      </Modal>
    </>
  )
}
