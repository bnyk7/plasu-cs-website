import { useEffect, useState } from 'react'
import { Plus, Trash2, ShieldCheck } from 'lucide-react'
import DashboardHeader from '../../components/DashboardHeader'
import Modal from '../../components/Modal'
import { Loader } from '../../components/Loader'
import { usersApi } from '../../services/api'
import { useToast } from '../../components/Toast'
import { formatDate } from '../../utils/constants'

const emptyForm = { full_name: '', email: '', username: '', password: '', role_id: 3 }

export default function Users() {
  const { showToast } = useToast()
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [modalOpen, setModalOpen] = useState(false)
  const [form, setForm] = useState(emptyForm)
  const [saving, setSaving] = useState(false)
  const [deleteTarget, setDeleteTarget] = useState(null)

  function fetchData() {
    setLoading(true)
    usersApi.list().then((res) => setUsers(res.data)).finally(() => setLoading(false))
  }

  useEffect(() => { fetchData() }, [])

  async function handleSave(e) {
    e.preventDefault()
    setSaving(true)
    try {
      await usersApi.create(form)
      showToast('Staff account created', 'success')
      setModalOpen(false)
      setForm(emptyForm)
      fetchData()
    } catch (err) {
      showToast(err.message, 'error')
    } finally {
      setSaving(false)
    }
  }

  async function handleDelete() {
    try {
      await usersApi.remove(deleteTarget.id)
      showToast('User removed', 'success')
      setDeleteTarget(null)
      fetchData()
    } catch (err) {
      showToast(err.message, 'error')
    }
  }

  if (loading) return <Loader label="Loading users..." />

  return (
    <>
      <DashboardHeader title="Manage Users" subtitle="Control who can access the admin dashboard and what they can do." />

      <div className="p-6 space-y-6">
        <div className="flex justify-end">
          <button
            onClick={() => setModalOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary text-white font-semibold text-sm hover:bg-primary-dark transition-colors"
          >
            <Plus size={16} /> New User
          </button>
        </div>

        <div className="bg-white rounded-2xl shadow-card border border-slate-100 overflow-x-auto">
          <table className="w-full text-sm min-w-[640px]">
            <thead className="bg-slate-50 text-slate-500 text-left">
              <tr>
                <th className="px-6 py-3 font-medium">Name</th>
                <th className="px-6 py-3 font-medium">Role</th>
                <th className="px-6 py-3 font-medium">Status</th>
                <th className="px-6 py-3 font-medium">Last Login</th>
                <th className="px-6 py-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.id} className="border-t border-slate-100">
                  <td className="px-6 py-3">
                    <div className="font-medium text-ink">{u.full_name}</div>
                    <div className="text-xs text-slate-400">{u.email}</div>
                  </td>
                  <td className="px-6 py-3 capitalize">
                    <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full bg-primary/10 text-primary">
                      <ShieldCheck size={12} /> {u.role}
                    </span>
                  </td>
                  <td className="px-6 py-3 capitalize">{u.status}</td>
                  <td className="px-6 py-3 text-slate-500">{u.last_login ? formatDate(u.last_login) : 'Never'}</td>
                  <td className="px-6 py-3 text-right">
                    <button onClick={() => setDeleteTarget(u)} className="p-2 rounded-lg hover:bg-red-50 text-red-500" aria-label="Delete">
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="New Staff Account"
        footer={
          <>
            <button onClick={() => setModalOpen(false)} className="px-4 py-2 rounded-lg text-sm font-medium text-slate-500 hover:bg-slate-100">Cancel</button>
            <button form="user-form" type="submit" disabled={saving} className="px-4 py-2 rounded-lg text-sm font-semibold bg-primary text-white hover:bg-primary-dark disabled:opacity-60">
              {saving ? 'Creating...' : 'Create User'}
            </button>
          </>
        }
      >
        <form id="user-form" onSubmit={handleSave} className="space-y-4">
          <input required value={form.full_name} onChange={(e) => setForm({ ...form, full_name: e.target.value })} placeholder="Full name" className="w-full px-3 py-2.5 rounded-lg bg-slate-50 border border-slate-100 text-sm outline-none" />
          <input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="Email address" className="w-full px-3 py-2.5 rounded-lg bg-slate-50 border border-slate-100 text-sm outline-none" />
          <input required value={form.username} onChange={(e) => setForm({ ...form, username: e.target.value })} placeholder="Username" className="w-full px-3 py-2.5 rounded-lg bg-slate-50 border border-slate-100 text-sm outline-none" />
          <input required type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} placeholder="Temporary password" className="w-full px-3 py-2.5 rounded-lg bg-slate-50 border border-slate-100 text-sm outline-none" />
          <select value={form.role_id} onChange={(e) => setForm({ ...form, role_id: Number(e.target.value) })} className="w-full px-3 py-2.5 rounded-lg bg-slate-50 border border-slate-100 text-sm outline-none">
            <option value={1}>Admin</option>
            <option value={2}>Editor</option>
            <option value={3}>Viewer</option>
          </select>
        </form>
      </Modal>

      <Modal
        open={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        title="Remove User"
        footer={
          <>
            <button onClick={() => setDeleteTarget(null)} className="px-4 py-2 rounded-lg text-sm font-medium text-slate-500 hover:bg-slate-100">Cancel</button>
            <button onClick={handleDelete} className="px-4 py-2 rounded-lg text-sm font-semibold bg-red-600 text-white hover:bg-red-700">Remove</button>
          </>
        }
      >
        <p className="text-sm text-slate-600">
          Remove <span className="font-semibold">{deleteTarget?.full_name}</span> from staff accounts? They will immediately lose dashboard access.
        </p>
      </Modal>
    </>
  )
}
