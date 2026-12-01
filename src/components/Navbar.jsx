import { useEffect, useState } from 'react'
import { NavLink, useLocation, useNavigate } from 'react-router-dom'
import { Menu, X, LogOut } from 'lucide-react'
import Logo from './Logo'
import { Avatar, Button } from './ui'
import { useApp } from '../context/AppContext'

const LINKS = [
  { to: '/', label: 'Home', end: true },
  { to: '/courses', label: 'Find a tutor' },
  { to: '/partners', label: 'Study partners' },
  { to: '/dashboard', label: 'Dashboard' },
]

const ROLE_LABEL = { learner: 'Learner', tutor: 'Tutor', both: 'Learner & tutor' }

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { user, logout } = useApp()
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  const linkCls = ({ isActive }) =>
    `rounded-lg px-3 py-2 text-sm font-medium transition ${isActive ? 'bg-brand-50 text-brand-700' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'}`

  const initials = user?.name.split(' ').map((p) => p[0]).slice(0, 2).join('').toUpperCase()

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Logo />

        <div className="hidden items-center gap-1 md:flex">
          {LINKS.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.end} className={linkCls}>
              {l.label}
            </NavLink>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          {user ? (
            <>
              <div className="flex items-center gap-2">
                <Avatar initials={initials} size="sm" />
                <div className="leading-tight">
                  <p className="text-sm font-semibold">{user.name}</p>
                  <p className="text-xs text-slate-500">{ROLE_LABEL[user.role]}</p>
                </div>
              </div>
              <button onClick={handleLogout} className="rounded-lg p-2 text-slate-500 hover:bg-slate-100" title="Log out" aria-label="Log out">
                <LogOut size={18} />
              </button>
            </>
          ) : (
            <>
              <Button to="/login" variant="ghost" size="sm">Log in</Button>
              <Button to="/login?mode=signup" size="sm">Sign up</Button>
            </>
          )}
        </div>

        <button className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 md:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-slate-200 bg-white px-4 pb-4 md:hidden">
          <div className="flex flex-col gap-1 pt-2">
            {LINKS.map((l) => (
              <NavLink key={l.to} to={l.to} end={l.end} className={linkCls}>
                {l.label}
              </NavLink>
            ))}
          </div>
          <div className="mt-3 border-t border-slate-200 pt-3">
            {user ? (
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Avatar initials={initials} size="sm" />
                  <div className="leading-tight">
                    <p className="text-sm font-semibold">{user.name}</p>
                    <p className="text-xs text-slate-500">{ROLE_LABEL[user.role]}</p>
                  </div>
                </div>
                <Button variant="secondary" size="sm" onClick={handleLogout}>
                  <LogOut size={16} /> Log out
                </Button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                <Button to="/login" variant="secondary">Log in</Button>
                <Button to="/login?mode=signup">Sign up</Button>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  )
}
