import Breadcrumb from '../components/Breadcrumb'
import FacultyCard from '../components/FacultyCard'

// Static directory data. In production this would come from a
// `staff` API endpoint following the same pattern as announcements.
const STAFF = [
  { name: 'Dr. Datukun Kalamba Aristarkus', title: 'Head of Department', specialty: 'Networking', email: 'kalambada@gmail.com' },
  { name: 'Mr. Daniel Pwajok', title: 'Senior Lecturer', specialty: 'Software Engineering', email: 'daniel.pwajok@plasu.edu.ng' },
  { name: 'Miss Grace Bot', title: 'Lecturer II', specialty: 'Database Systems', email: 'grace.bot@plasu.edu.ng' },
  { name: 'Dr. Samuel Danladi', title: 'Senior Lecturer', specialty: 'Cybersecurity', email: 'samuel.danladi@plasu.edu.ng' },
  { name: 'Mrs. Ruth Bala', title: 'Lecturer I', specialty: 'Computer Networks', email: 'ruth.bala@plasu.edu.ng' },
  { name: 'Mr. Emmanuel Choji', title: 'Assistant Lecturer', specialty: 'Web Technologies', email: 'emmanuel.choji@plasu.edu.ng' },
]

export default function Staff() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Breadcrumb items={[{ label: 'Staff Directory' }]} />
      <div className="mb-10">
        <span className="text-sm font-semibold text-primary uppercase tracking-wide">Our People</span>
        <h1 className="font-display text-4xl font-bold text-ink mt-2">Staff Directory</h1>
        <p className="text-slate-500 mt-2">Meet the lecturers and researchers driving the department forward.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {STAFF.map((s) => <FacultyCard key={s.email} staff={s} />)}
      </div>
    </div>
  )
}
