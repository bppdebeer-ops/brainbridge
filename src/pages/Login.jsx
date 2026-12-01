import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { BookOpen, GraduationCap, Repeat, Sparkles } from 'lucide-react'
import Logo from '../components/Logo'
import { Button } from '../components/ui'
import { useApp } from '../context/AppContext'

const ROLES = [
  { key: 'learner', icon: BookOpen, title: 'Learner', text: 'I want help with my courses' },
  { key: 'tutor', icon: GraduationCap, title: 'Tutor', text: 'I want to help others and earn' },
  { key: 'both', icon: Repeat, title: 'Both', text: 'Teach some, learn some, use credits' },
]

const PROGRAMS = [
  'BSc Applied Mathematics', 'BSc Computer Science & Engineering', 'BSc Data Science', 'BSc Electrical Engineering',
  'BSc Mechanical Engineering', 'BSc Applied Physics', 'BSc Industrial Engineering', 'BSc Psychology & Technology',
  'BSc Architecture, Urbanism & Building Sciences', 'BSc Chemical Engineering', 'MSc (any programme)',
]

export default function Login() {
  const [params] = useSearchParams()
  const [mode, setMode] = useState(params.get('mode') === 'signup' ? 'signup' : 'login')
  const [role, setRole] = useState('both')
  const [form, setForm] = useState({ name: '', email: '', password: '', program: PROGRAMS[0] })
  const [error, setError] = useState('')
  const { login } = useApp()
  const navigate = useNavigate()
  const next = params.get('next') || '/dashboard'

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  const finish = (user) => {
    login(user)
    navigate(next, { replace: true })
  }

  const submit = (e) => {
    e.preventDefault()
    if (!form.email.toLowerCase().endsWith('@student.tue.nl')) {
      setError('Please use your TU/e student e-mail (…@student.tue.nl).')
      return
    }
    if (mode === 'signup' && !form.name.trim()) {
      setError('Please enter your name.')
      return
    }
    const nameFromEmail = form.email.split('@')[0].split('.').map((p) => p[0]?.toUpperCase() + p.slice(1)).join(' ')
    finish({ name: form.name.trim() || nameFromEmail, email: form.email, role, program: form.program })
  }

  const demoLogin = () =>
    finish({ name: 'Alex Jansen', email: 'a.jansen@student.tue.nl', role: 'both', program: 'BSc Applied Mathematics' })

  return (
    <div className="mx-auto grid max-w-6xl gap-10 px-4 py-10 sm:px-6 md:py-16 lg:grid-cols-2">
      <div className="hidden flex-col justify-center lg:flex">
        <Logo />
        <h1 className="mt-6 text-4xl font-extrabold leading-tight">
          {mode === 'signup' ? 'Try Brainbridge.' : 'Welcome back!'}
        </h1>
        <p className="mt-4 max-w-md text-lg text-slate-600">
          Get help from students who aced your course, earn money or credits by tutoring, and find people to study with.
        </p>
        <div className="mt-8 rounded-2xl bg-brand-50 p-5 text-sm text-brand-900">
          <p className="flex items-center gap-2 font-semibold"><Sparkles size={16} /> Prototype note</p>
          <p className="mt-1">There is no real account and nothing is sent anywhere. Any <b>@student.tue.nl</b> address works (it is only stored in your own browser), or use the demo account.</p>
        </div>
      </div>

      <div className="card mx-auto w-full max-w-lg p-6 sm:p-8">
        <div className="mb-6 grid grid-cols-2 rounded-xl bg-slate-100 p-1 text-sm font-semibold">
          {['login', 'signup'].map((m) => (
            <button
              key={m}
              onClick={() => { setMode(m); setError('') }}
              className={`rounded-lg py-2 transition ${mode === m ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500'}`}
            >
              {m === 'login' ? 'Log in' : 'Sign up'}
            </button>
          ))}
        </div>

        <form onSubmit={submit} className="space-y-4">
          <div>
            <span className="label">I want to join as</span>
            <div className="grid grid-cols-3 gap-2">
              {ROLES.map((r) => (
                <button
                  type="button"
                  key={r.key}
                  onClick={() => setRole(r.key)}
                  className={`rounded-xl border-2 p-3 text-left transition ${role === r.key ? 'border-brand-600 bg-brand-50' : 'border-slate-200 hover:border-slate-300'}`}
                >
                  <r.icon size={20} className={role === r.key ? 'text-brand-600' : 'text-slate-400'} />
                  <p className="mt-2 text-sm font-semibold">{r.title}</p>
                  <p className="mt-0.5 hidden text-xs text-slate-500 sm:block">{r.text}</p>
                </button>
              ))}
            </div>
          </div>

          {mode === 'signup' && (
            <>
              <div>
                <label className="label" htmlFor="name">Full name</label>
                <input id="name" className="input" value={form.name} onChange={set('name')} placeholder="e.g. Alex Jansen" />
              </div>
              <div>
                <label className="label" htmlFor="program">Programme</label>
                <select id="program" className="input" value={form.program} onChange={set('program')}>
                  {PROGRAMS.map((p) => <option key={p}>{p}</option>)}
                </select>
              </div>
            </>
          )}
          <div>
            <label className="label" htmlFor="email">TU/e e-mail</label>
            <input id="email" type="email" className="input" value={form.email} onChange={set('email')} placeholder="a.jansen@student.tue.nl" />
          </div>
          <div>
            <label className="label" htmlFor="password">Password</label>
            <input id="password" type="password" className="input" value={form.password} onChange={set('password')} placeholder="••••••••" />
          </div>

          {mode === 'signup' && (role === 'tutor' || role === 'both') && (
            <p className="rounded-xl bg-accent-100 p-3 text-xs text-amber-900">
              As a tutor you can teach courses you passed with an <b>8.0 or higher</b>. In the full version, your grade would be checked before you can tutor a course.
            </p>
          )}

          {error && <p className="rounded-xl bg-rose-50 p-3 text-sm text-rose-700">{error}</p>}

          <Button type="submit" className="w-full" size="lg">
            {mode === 'signup' ? 'Create account' : 'Log in'}
          </Button>
        </form>

        <div className="my-5 flex items-center gap-3 text-xs text-slate-400">
          <span className="h-px flex-1 bg-slate-200" /> or <span className="h-px flex-1 bg-slate-200" />
        </div>
        <Button variant="secondary" className="w-full" onClick={demoLogin}>
          Continue as demo student (Alex, learner & tutor)
        </Button>
      </div>
    </div>
  )
}
