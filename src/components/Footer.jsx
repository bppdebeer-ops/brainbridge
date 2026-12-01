import { Link } from 'react-router-dom'
import Logo from './Logo'
import { useApp } from '../context/AppContext'

export default function Footer() {
  const { resetDemo } = useApp()
  return (
    <footer className="mt-16 bg-slate-900 text-slate-400">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-4">
        <div className="md:col-span-2">
          <Logo light />
          <p className="mt-3 max-w-sm text-sm">
            Peer tutoring and study partners by students, for students. A concept by students in Eindhoven.
          </p>
          <p className="mt-3 max-w-sm text-xs text-slate-500">
            Brainbridge is an independent student initiative and is not affiliated with or endorsed by Eindhoven University of Technology (TU/e).
          </p>
        </div>
        <div>
          <h4 className="mb-3 text-sm font-semibold text-white">Platform</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/courses" className="hover:text-white">Find a tutor</Link></li>
            <li><Link to="/partners" className="hover:text-white">Study partners</Link></li>
            <li><Link to="/login?mode=signup" className="hover:text-white">Become a tutor</Link></li>
            <li><Link to="/dashboard" className="hover:text-white">Dashboard</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="mb-3 text-sm font-semibold text-white">Prototype</h4>
          <p className="text-sm">This is a clickable demo. All people, reviews and bookings are fictional examples. No real payments or accounts.</p>
          <button onClick={resetDemo} className="mt-3 text-sm font-medium text-accent-300 hover:text-accent-400">
            Reset demo data
          </button>
        </div>
      </div>
      <div className="border-t border-slate-800 py-4 text-center text-xs">
        © 2026 Brainbridge, a university assignment prototype.
      </div>
    </footer>
  )
}
