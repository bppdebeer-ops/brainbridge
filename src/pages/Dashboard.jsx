import { useState } from 'react'
import {
  Award, BookOpen, CalendarClock, CalendarDays, Clock, Coins, GraduationCap, History, Search, Star, TrendingUp, Users, Wallet,
} from 'lucide-react'
import SessionCard from '../components/SessionCard'
import RatingForm from '../components/RatingForm'
import { Badge, Button, EmptyState } from '../components/ui'
import { useApp } from '../context/AppContext'
import { DEMO_TUTOR_COURSES, PRICING, TUTOR_HISTORY, euro, getCourse, getTutor } from '../data/mockData'

const byDate = (a, b) => `${a.date}${a.time}`.localeCompare(`${b.date}${b.time}`)

function Stat({ icon: Icon, label, value, sub, color = 'text-brand-600 bg-brand-50' }) {
  return (
    <div className="card p-5">
      <div className={`mb-3 flex h-10 w-10 items-center justify-center rounded-xl ${color}`}><Icon size={20} /></div>
      <p className="text-2xl font-extrabold">{value}</p>
      <p className="text-sm text-slate-500">{label}</p>
      {sub && <p className="mt-1 text-xs text-slate-400">{sub}</p>}
    </div>
  )
}

export default function Dashboard() {
  const { user, isLearner, isTutor, setRole } = useApp()
  const [tab, setTab] = useState(isLearner ? 'learner' : 'tutor')
  const active = isLearner && isTutor ? tab : isLearner ? 'learner' : 'tutor'

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-semibold text-brand-600">Dashboard</p>
          <h1 className="mt-1 text-2xl font-extrabold sm:text-3xl">Hi {user.name.split(' ')[0]} 👋</h1>
          <p className="mt-1 text-slate-600">{user.program} · <span className="text-slate-400">sessions, earnings and ratings below are demo data</span></p>
        </div>
        {isLearner && isTutor && (
          <div className="grid grid-cols-2 rounded-xl bg-slate-200/70 p-1 text-sm font-semibold">
            {[['learner', 'As learner', BookOpen], ['tutor', 'As tutor', GraduationCap]].map(([k, label, Icon]) => (
              <button
                key={k}
                onClick={() => setTab(k)}
                className={`flex items-center justify-center gap-2 rounded-lg px-4 py-2 transition ${active === k ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500'}`}
              >
                <Icon size={16} /> {label}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="mt-8">{active === 'learner' ? <LearnerView /> : <TutorView />}</div>

      {(!isLearner || !isTutor) && (
        <div className="mt-10 flex flex-col items-center justify-between gap-4 rounded-2xl bg-accent-100 p-6 sm:flex-row">
          <p className="text-sm text-amber-900">
            {isLearner
              ? <><b>Passed a course with an 8 or higher?</b> Become a tutor too: earn money or credits to spend on your own courses.</>
              : <><b>Need help yourself?</b> Switch on your learner profile and spend your tutoring credits.</>}
          </p>
          <Button variant="primary" size="sm" onClick={() => setRole('both')}>
            {isLearner ? 'Also become a tutor' : 'Also become a learner'}
          </Button>
        </div>
      )}
    </div>
  )
}

function LearnerView() {
  const { learnerSessions, cancelSession, rateSession, credits, isTutor } = useApp()
  const upcoming = learnerSessions.filter((s) => s.status === 'upcoming').sort(byDate)
  const past = learnerSessions.filter((s) => s.status === 'past').sort(byDate).reverse()
  const toRate = past.filter((s) => !s.rating).length
  const hours = learnerSessions.reduce((sum, s) => sum + s.duration, 0)
  const spent = learnerSessions.reduce((sum, s) => sum + (s.price || 0), 0)

  return (
    <div className="space-y-10">
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <Stat icon={CalendarClock} label="Upcoming sessions" value={upcoming.length} />
        <Stat icon={Clock} label="Hours of tutoring" value={hours} color="text-emerald-600 bg-emerald-50" />
        <Stat icon={Wallet} label="Total spent" value={euro(spent)} sub="Demo data" color="text-accent-600 bg-accent-100" />
        {isTutor
          ? <Stat icon={Coins} label="Tutoring credits" value={credits} sub="1 credit = 1 hour of help" color="text-violet-600 bg-violet-50" />
          : <Stat icon={Star} label="Sessions to rate" value={toRate} color="text-rose-600 bg-rose-50" />}
      </div>

      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="flex items-center gap-2 text-xl font-bold"><CalendarDays size={20} className="text-brand-600" /> Upcoming sessions</h2>
          <Button to="/courses" size="sm" variant="ghost"><Search size={16} /> Book another</Button>
        </div>
        {upcoming.length ? (
          <div className="space-y-3">
            {upcoming.map((s) => {
              const tutor = getTutor(s.tutorId)
              return (
                <SessionCard
                  key={s.id} person={tutor.name} initials={tutor.initials} color={tutor.color}
                  courseCode={s.courseCode} date={s.date} time={s.time} duration={s.duration} roomId={s.roomId}
                  right={
                    <div className="flex items-center justify-between gap-2 sm:flex-col sm:items-end">
                      {s.paidWithCredits ? <Badge color="green">{s.duration} credits</Badge> : <span className="font-semibold">{euro(s.price)}</span>}
                      <button onClick={() => cancelSession(s.id)} className="text-xs font-medium text-rose-600 hover:text-rose-800">Cancel</button>
                    </div>
                  }
                />
              )
            })}
          </div>
        ) : (
          <EmptyState icon={CalendarDays} title="No upcoming sessions" text="Find a tutor for one of your courses." action={<Button to="/courses">Find a tutor</Button>} />
        )}
      </section>

      <section>
        <h2 className="mb-4 flex items-center gap-2 text-xl font-bold">
          <History size={20} className="text-brand-600" /> Past sessions
          {toRate > 0 && <Badge color="amber">{toRate} to rate</Badge>}
        </h2>
        <div className="space-y-3">
          {past.map((s) => {
            const tutor = getTutor(s.tutorId)
            return (
              <SessionCard
                key={s.id} person={tutor.name} initials={tutor.initials} color={tutor.color}
                courseCode={s.courseCode} date={s.date} time={s.time} duration={s.duration} roomId={s.roomId}
                right={<span className="font-semibold text-slate-500">{euro(s.price)}</span>}
              >
                <RatingForm session={s} tutorName={tutor.name} onSubmit={(rating, feedback) => rateSession(s.id, rating, feedback)} />
              </SessionCard>
            )
          })}
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2">
        <div className="card flex items-center gap-4 p-5">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent-100 text-accent-600"><Users size={22} /></div>
          <div className="flex-1">
            <p className="font-semibold">Don't study alone</p>
            <p className="text-sm text-slate-500">Students in your courses are looking for partners.</p>
          </div>
          <Button to="/partners" size="sm" variant="secondary">Browse</Button>
        </div>
        <div className="card flex items-center gap-4 p-5">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600"><Search size={22} /></div>
          <div className="flex-1">
            <p className="font-semibold">Need help with another course?</p>
            <p className="text-sm text-slate-500">Find a tutor who passed it with an 8.0 or higher.</p>
          </div>
          <Button to="/courses" size="sm" variant="secondary">Search</Button>
        </div>
      </section>
    </div>
  )
}

function TutorView() {
  const { tutorSessions, credits, payoutMode, setPayoutMode } = useApp()
  const upcoming = [...tutorSessions].sort(byDate)
  const rate = PRICING.tutorPayoutPerHour
  const totalHours = TUTOR_HISTORY.reduce((s, m) => s + m.hours, 0)
  const thisMonth = TUTOR_HISTORY[TUTOR_HISTORY.length - 1]
  const plannedHours = upcoming.reduce((s, x) => s + x.duration, 0)
  const max = Math.max(...TUTOR_HISTORY.map((m) => m.hours))

  return (
    <div className="space-y-10">
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <Stat icon={Wallet} label="Earned this month" value={euro(thisMonth.hours * rate)} sub={`${thisMonth.hours} h taught · ${plannedHours} h planned`} color="text-emerald-600 bg-emerald-50" />
        <Stat icon={TrendingUp} label="Total earned" value={euro(totalHours * rate)} sub={`${totalHours} hours since August`} />
        <Stat icon={Coins} label="Tutoring credits" value={credits} sub="1 credit = 1 hour of help" color="text-violet-600 bg-violet-50" />
        <Stat icon={Star} label="Your rating" value="4.8" sub="from 19 reviews" color="text-accent-600 bg-accent-100" />
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
        <section className="card flex flex-col p-5 sm:p-6">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold">Earnings overview</h2>
            <span className="text-sm text-slate-500">{euro(rate)} per hour</span>
          </div>
          <div className="mt-6 flex min-h-52 flex-1 items-end gap-3 sm:gap-5">
            {TUTOR_HISTORY.map((m, i) => {
              const current = i === TUTOR_HISTORY.length - 1
              return (
                <div key={m.month} className="flex h-full flex-1 flex-col items-center justify-end gap-2">
                  <span className="text-xs font-semibold text-slate-600">{m.hours ? euro(m.hours * rate).replace(',00', '') : ''}</span>
                  <div
                    className={`w-full max-w-14 rounded-t-lg ${current ? 'bg-accent-400' : 'bg-brand-500'}`}
                    style={{ height: `${(m.hours / max) * 75}%`, minHeight: m.hours ? 4 : 0 }}
                    title={`${m.hours} hours`}
                  />
                  <span className={`text-xs ${current ? 'font-bold text-slate-800' : 'text-slate-500'}`}>{m.month}</span>
                </div>
              )
            })}
          </div>
          <p className="mt-4 text-xs text-slate-400">December so far (sessions completed). Payouts are made monthly.</p>
        </section>

        <section className="card p-5 sm:p-6">
          <h2 className="text-lg font-bold">Credits & payout</h2>
          <div className="mt-4 rounded-2xl bg-gradient-to-br from-violet-600 to-brand-600 p-5 text-white">
            <p className="text-sm text-violet-100">Credit balance</p>
            <p className="mt-1 text-4xl font-extrabold">{credits}</p>
            <p className="mt-1 text-sm text-violet-100">= {credits} hours of tutoring for your own courses</p>
            <Button to="/courses" variant="accent" size="sm" className="mt-4">Spend credits</Button>
          </div>
          <p className="mt-5 text-sm font-semibold">How do you want to be paid?</p>
          <div className="mt-2 space-y-2">
            {[
              ['cash', 'Money', `${euro(rate)} per hour, paid monthly`],
              ['credits', 'Credits', '1 credit per hour, spend on your own courses'],
              ['mix', 'Mix', 'Half money, half credits'],
            ].map(([k, title, text]) => (
              <label key={k} className={`flex cursor-pointer items-center gap-3 rounded-xl border-2 p-3 transition ${payoutMode === k ? 'border-brand-600 bg-brand-50' : 'border-slate-200'}`}>
                <input type="radio" name="payout" className="h-4 w-4 accent-brand-600" checked={payoutMode === k} onChange={() => setPayoutMode(k)} />
                <div>
                  <p className="text-sm font-semibold">{title}</p>
                  <p className="text-xs text-slate-500">{text}</p>
                </div>
              </label>
            ))}
          </div>
        </section>
      </div>

      <section>
        <h2 className="mb-4 flex items-center gap-2 text-xl font-bold"><CalendarDays size={20} className="text-brand-600" /> Upcoming sessions you teach</h2>
        <div className="space-y-3">
          {upcoming.map((s) => (
            <SessionCard
              key={s.id} person={s.learnerName}
              initials={s.learnerName.split(' ').map((p) => p[0]).filter((c) => c === c.toUpperCase()).slice(0, 2).join('')}
              color="bg-slate-400"
              courseCode={s.courseCode} date={s.date} time={s.time} duration={s.duration} roomId={s.roomId}
              right={<span className="font-semibold text-emerald-600">+{euro(s.duration * rate)}</span>}
            />
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-4 flex items-center gap-2 text-xl font-bold"><Award size={20} className="text-brand-600" /> Courses you can teach</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {DEMO_TUTOR_COURSES.map((c) => (
            <div key={c.code} className="card flex items-center justify-between p-4">
              <div>
                <p className="font-mono text-sm font-bold text-brand-700">{c.code}</p>
                <p className="text-sm">{getCourse(c.code).name}</p>
              </div>
              <Badge color="green">Grade {c.grade.toFixed(1)}</Badge>
            </div>
          ))}
          <div className="flex items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 p-4 text-center text-sm text-slate-500">
            + Add a course (grade ≥ 8.0 required)
          </div>
        </div>
      </section>
    </div>
  )
}
