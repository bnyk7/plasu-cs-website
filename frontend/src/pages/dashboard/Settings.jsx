import { useState } from 'react'
import DashboardHeader from '../../components/DashboardHeader'
import { useAuth } from '../../context/AuthContext'
import { useToast } from '../../components/Toast'
import { usersApi } from '../../services/api'

export default function Settings() {
  const { user } = useAuth()
  const { showToast } = useToast()
  const [form, setForm] = useState({ full_name: user?.full_name || '', email: user?.email || '' })
  const [password, setPassword] = useState('')
  const [saving, setSaving] = useState(false)

  async function handleSave(e) {
    e.preventDefault()
    setSaving(true)
    try {
      const payload = { ...form }
      if (password) payload.password = password
      await usersApi.update(user.id, payload)
      showToast('Profile updated', 'success')
      setPassword('')
    } catch (err) {
      showToast(err.message, 'error')
    } finally {
      setSaving(false)
    }
  }

  return (
    <>
      <DashboardHeader title="Profile Settings" subtitle="Update your account details and password." />

      <div className="p-6 max-w-xl">
        <form onSubmit={handleSave} className="bg-white rounded-2xl shadow-card border border-slate-100 p-6 space-y-4">
          <div>
            <label className="text-sm font-medium text-slate-600 mb-1 block">Full name</label>
            <input
              value={form.full_name} onChange={(e) => setForm({ ...form, full_name: e.target.value })}
              className="w-full px-3 py-2.5 rounded-lg bg-slate-50 border border-slate-100 text-sm outline-none"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-slate-600 mb-1 block">Email address</label>
            <input
              type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full px-3 py-2.5 rounded-lg bg-slate-50 border border-slate-100 text-sm outline-none"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-slate-600 mb-1 block">New password</label>
            <input
              type="password" value={password} onChange={(e) => setPassword(e.target.value)}
              placeholder="Leave blank to keep current password"
              className="w-full px-3 py-2.5 rounded-lg bg-slate-50 border border-slate-100 text-sm outline-none"
            />
          </div>
          <div className="text-sm text-slate-400">
            Role: <span className="capitalize font-medium text-ink">{user?.role}</span> (contact an admin to change your role)
          </div>
          <button
            type="submit" disabled={saving}
            className="px-5 py-2.5 rounded-xl bg-primary text-white font-semibold text-sm hover:bg-primary-dark disabled:opacity-60"
          >
            {saving ? 'Saving...' : 'Save Changes'}
          </button>
        </form>
      </div>
    </>
  )
}
