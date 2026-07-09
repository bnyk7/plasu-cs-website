import Breadcrumb from '../components/Breadcrumb'
import ProgrammeCard from '../components/ProgrammeCard'

const PROGRAMMES = [
  { name: 'B.Sc. Computer Science', duration: '4 years (UTME) / 3 years (Direct Entry)', description: 'A comprehensive undergraduate programme covering software engineering, algorithms, databases, and networks.' },
  { name: 'PGD Computer Science', duration: '1 year', description: 'A postgraduate diploma bridging graduates from other disciplines into computing.' },
  { name: 'M.Sc. Computer Science', duration: '18-24 months', description: 'Advanced study and research in artificial intelligence, security, or systems.' },
  { name: 'Ph.D. Computer Science', duration: '3-5 years', description: 'Doctoral research training producing original contributions to computing knowledge.' },
]

export default function Programmes() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Breadcrumb items={[{ label: 'Academic Programmes' }]} />
      <div className="mb-10">
        <span className="text-sm font-semibold text-primary uppercase tracking-wide">Programmes</span>
        <h1 className="font-display text-4xl font-bold text-ink mt-2">Academic Programmes</h1>
        <p className="text-slate-500 mt-2">From undergraduate to doctoral study, choose the path that fits your goals.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {PROGRAMMES.map((p) => <ProgrammeCard key={p.name} programme={p} />)}
      </div>
    </div>
  )
}
