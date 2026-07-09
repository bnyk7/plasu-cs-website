import { useState } from 'react'
import { MapPin, Mail, Phone, Send } from 'lucide-react'
import Breadcrumb from '../components/Breadcrumb'
import { useToast } from '../components/Toast'
import api from '../services/api'

export default function Contact() {
  const { showToast } = useToast()
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [submitting, setSubmitting] = useState(false)

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setSubmitting(true)
    try {
      await api.post('/contact.php', form)
      showToast('Your message has been sent. We will respond shortly.', 'success')
      setForm({ name: '', email: '', subject: '', message: '' })
    } catch (err) {
      showToast(err.message, 'error')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Breadcrumb items={[{ label: 'Contact' }]} />
      <div className="mb-10">
        <span className="text-sm font-semibold text-primary uppercase tracking-wide">Get in Touch</span>
        <h1 className="font-display text-4xl font-bold text-ink mt-2">Contact Us</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-1 space-y-6">
          <div className="flex items-start gap-3">
            <span className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0"><MapPin size={18} /></span>
            <div>
              <div className="font-semibold text-ink text-sm">Address</div>
              <div className="text-sm text-slate-500">PLASU Main Campus, Bokkos, Plateau State, Nigeria</div>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <span className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0"><Mail size={18} /></span>
            <div>
              <div className="font-semibold text-ink text-sm">Email</div>
              <div className="text-sm text-slate-500">cs-dept@plasu.edu.ng</div>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <span className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0"><Phone size={18} /></span>
            <div>
              <div className="font-semibold text-ink text-sm">Phone</div>
              <div className="text-sm text-slate-500">+234 810 295 2002</div>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="lg:col-span-2 bg-white rounded-2xl shadow-card p-8 border border-slate-100 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              name="name" required value={form.name} onChange={handleChange}
              placeholder="Full name"
              className="px-4 py-3 rounded-xl bg-slate-50 border border-slate-100 text-sm outline-none focus:ring-2 focus:ring-primary/30"
            />
            <input
              name="email" type="email" required value={form.email} onChange={handleChange}
              placeholder="Email address"
              className="px-4 py-3 rounded-xl bg-slate-50 border border-slate-100 text-sm outline-none focus:ring-2 focus:ring-primary/30"
            />
          </div>
          <input
            name="subject" value={form.subject} onChange={handleChange}
            placeholder="Subject"
            className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-100 text-sm outline-none focus:ring-2 focus:ring-primary/30"
          />
          <textarea
            name="message" required rows={5} value={form.message} onChange={handleChange}
            placeholder="Your message"
            className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-100 text-sm outline-none focus:ring-2 focus:ring-primary/30"
          />
          <button
            type="submit" disabled={submitting}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-white font-semibold text-sm hover:bg-primary-dark disabled:opacity-60 transition-colors"
          >
            <Send size={16} /> {submitting ? 'Sending...' : 'Send Message'}
          </button>
        </form>
      </div>
    </div>
  )
}
