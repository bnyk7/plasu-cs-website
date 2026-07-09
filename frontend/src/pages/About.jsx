import { Target, Eye, CheckCircle2 } from 'lucide-react'
import Breadcrumb from '../components/Breadcrumb'

export default function About() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Breadcrumb items={[{ label: 'About' }]} />

      <div className="max-w-3xl mb-12">
        <span className="text-sm font-semibold text-primary uppercase tracking-wide">About Us</span>
        <h1 className="font-display text-4xl font-bold text-ink mt-2">Department of Computer Science</h1>
        <p className="mt-4 text-slate-600 leading-relaxed">
          The Department of Computer Science at Plateau State University is committed to producing
          graduates equipped with strong theoretical foundations and practical skills in software
          engineering, artificial intelligence, cybersecurity, and information systems, ready to serve
          Nigeria's growing digital economy.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-14">
        <div className="bg-white rounded-2xl shadow-card p-8 border border-slate-100">
          <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4">
            <Target size={22} />
          </div>
          <h2 className="font-display font-semibold text-xl text-ink mb-2">Our Mission</h2>
          <p className="text-slate-600 text-sm leading-relaxed">
            To deliver quality, industry-relevant computer science education through rigorous
            teaching, research, and community engagement that prepares students for real-world
            problem solving.
          </p>
        </div>
        <div className="bg-white rounded-2xl shadow-card p-8 border border-slate-100">
          <div className="w-12 h-12 rounded-xl bg-secondary/20 text-secondary-dark flex items-center justify-center mb-4">
            <Eye size={22} />
          </div>
          <h2 className="font-display font-semibold text-xl text-ink mb-2">Our Vision</h2>
          <p className="text-slate-600 text-sm leading-relaxed">
            To be a leading center of computing excellence in North-Central Nigeria, recognized
            for producing graduates who lead innovation across academia and industry.
          </p>
        </div>
      </div>

      <div>
        <h2 className="font-display font-semibold text-2xl text-ink mb-6">Departmental Objectives</h2>
        <ul className="space-y-3">
          {[
            'Provide a solid grounding in computing theory, mathematics, and logic.',
            'Build practical software development and systems administration skills.',
            'Encourage research in AI, cybersecurity, and emerging technologies.',
            'Prepare students for SIWES, internships, and postgraduate study.',
            'Foster ethical, professional conduct in the practice of computing.',
          ].map((obj) => (
            <li key={obj} className="flex items-start gap-3 text-slate-600">
              <CheckCircle2 size={20} className="text-primary shrink-0 mt-0.5" />
              {obj}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
