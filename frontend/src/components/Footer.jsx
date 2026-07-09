import { Link } from 'react-router-dom'
import { GraduationCap, MapPin, Mail, Phone } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-ink text-white/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 md:grid-cols-4 gap-10">
        <div>
          <div className="flex items-center gap-2 text-white font-display font-bold text-lg mb-3">
            <span className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center">
              <GraduationCap size={18} />
            </span>
            PLASU CS
          </div>
          <p className="text-sm leading-relaxed">
            Department of Computer Science, Plateau State University, Bokkos — training
            tomorrow's software engineers, researchers, and innovators.
          </p>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-3 text-sm uppercase tracking-wide">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/about" className="hover:text-secondary transition-colors">About Department</Link></li>
            <li><Link to="/announcements" className="hover:text-secondary transition-colors">Announcements</Link></li>
            <li><Link to="/programmes" className="hover:text-secondary transition-colors">Academic Programmes</Link></li>
            <li><Link to="/staff" className="hover:text-secondary transition-colors">Staff Directory</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-3 text-sm uppercase tracking-wide">Resources</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/gallery" className="hover:text-secondary transition-colors">Gallery</Link></li>
            <li><Link to="/contact" className="hover:text-secondary transition-colors">Contact Us</Link></li>
            <li><Link to="/login" className="hover:text-secondary transition-colors">Staff Login</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-3 text-sm uppercase tracking-wide">Contact</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-2"><MapPin size={16} className="mt-0.5 shrink-0" /> PLASU Main Campus, Bokkos, Plateau State</li>
            <li className="flex items-center gap-2"><Mail size={16} /> cs-dept@plasu.edu.ng</li>
            <li className="flex items-center gap-2"><Phone size={16} /> +234 810 295 2002</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 py-5 text-center text-xs text-white/50">
        © {new Date().getFullYear()} Department of Computer Science, Plateau State University. All rights reserved.
      </div>
    </footer>
  )
}
