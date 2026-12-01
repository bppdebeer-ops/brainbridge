import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  ArrowRight, BookOpen, Building2, CalendarCheck, Coins, GraduationCap, HeartHandshake,
  Quote, Search, Smile, TrendingUp, Users, Wallet,
} from 'lucide-react'
import { Button } from '../components/ui'
import StarRating from '../components/StarRating'
import { COURSES, PRICING, STUDY_PARTNERS, TESTIMONIALS, TUTORS, euro } from '../data/mockData'

const STEPS = [
  { icon: Search, title: 'Search your course', text: 'Type a course code like 2WBB0 or a name like "Calculus". We show everyone who can help.' },
  { icon: GraduationCap, title: 'Match with a top student', text: 'Only students who passed the course with an 8 or higher can tutor it. Compare grade, rating and price.' },
  { icon: CalendarCheck, title: 'Book & study', text: 'Pick a time and meet online or in a TU/e study room. Pay a small fee per session. Done.' },
]

const AUDIENCES = [
  {
    icon: BookOpen, color: 'bg-brand-600', title: 'For learners',
    points: ['Help from someone who passed the same course recently', `Around ${euro(12.5)} per hour, not ${PRICING.commercialRange}`, 'Study partners so you never study alone', 'Free study rooms on campus'],
  },
  {
    icon: Wallet, color: 'bg-accent-500', title: 'For tutors',
    points: [`Earn up to ${euro(15)} per hour, flexible around your schedule`, 'Or earn tutoring credits to get help with your own courses', 'Teaching makes your own knowledge stronger', 'A great line on your CV'],
  },
  {
    icon: Building2, color: 'bg-emerald-600', title: 'For TU/e',
    points: ['Better study progression and fewer dropouts', 'Less loneliness and a stronger student community', 'Insight into which courses students struggle with', 'Subsidised sessions for first-year students'],
  },
]

const STATS = [
  { value: `${TUTORS.length * 14}+`, label: 'Verified student tutors' },
  { value: `${COURSES.length * 9}+`, label: 'TU/e courses covered' },
  { value: '4.8 / 5', label: 'Average session rating' },
  { value: '-70%', label: 'Cheaper than commercial tutoring' },
]

export default function Landing() {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-900 via-brand-700 to-brand-500 text-white">
        <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-accent-400/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 -left-16 h-80 w-80 rounded-full bg-sky-400/20 blur-3xl" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-2">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-sm font-medium ring-1 ring-white/20">
              <span className="h-2 w-2 rounded-full bg-accent-400" /> Now live at TU/e Eindhoven
            </span>
            <h1 className="mt-5 text-4xl font-extrabold leading-tight !text-white sm:text-5xl">
              Struggling with a course? <span className="text-accent-300">A fellow student</span> already aced it.
            </h1>
            <p className="mt-5 max-w-xl text-lg text-brand-100">
              Brainbridge matches you with TU/e students who passed your course with a high grade. Affordable peer tutoring,
              study partners and free study rooms, all in one place.
            </p>

            <form
              className="mt-8 flex max-w-lg flex-col gap-2 rounded-2xl bg-white p-2 shadow-xl sm:flex-row"
              onSubmit={(e) => {
                e.preventDefault()
                navigate(`/courses${query ? `?q=${encodeURIComponent(query)}` : ''}`)
              }}
            >
              <div className="flex flex-1 items-center gap-2 px-3">
                <Search size={18} className="text-slate-400" />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Course code or name, e.g. 2WBB0"
                  className="w-full py-2 text-slate-800 outline-none placeholder:text-slate-400"
                />
              </div>
              <Button type="submit">Find a tutor <ArrowRight size={16} /></Button>
            </form>
            <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-brand-100">
              <Button to="/login?mode=signup" variant="accent" size="sm">Become a tutor</Button>
              <span className="flex items-center gap-1.5"><Coins size={16} /> From {euro(10.5)} per hour</span>
            </div>
          </div>

          {/* Hero visual: mini match preview */}
          <div className="relative mx-auto w-full max-w-md">
            <div className="rotate-1 rounded-3xl bg-white p-5 text-slate-800 shadow-2xl">
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold text-slate-500">Best matches for</p>
                <span className="rounded-lg bg-brand-50 px-2 py-0.5 font-mono text-sm font-bold text-brand-700">2WBB0 Calculus</span>
              </div>
              <div className="mt-4 space-y-3">
                {TUTORS.filter((t) => t.courses.some((c) => c.code === '2WBB0')).slice(0, 3).map((t) => (
                  <div key={t.id} className="flex items-center gap-3 rounded-2xl border border-slate-100 p-3">
                    <div className={`${t.color} flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold text-white`}>{t.initials}</div>
                    <div className="flex-1">
                      <p className="text-sm font-semibold">{t.name}</p>
                      <div className="flex items-center gap-2 text-xs text-slate-500">
                        <StarRating value={t.rating} size={12} /> {t.rating}
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xs font-semibold text-emerald-600">Grade {t.courses.find((c) => c.code === '2WBB0').grade}</p>
                      <p className="text-sm font-bold">{euro(t.rate)}/h</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="absolute -bottom-14 -left-4 flex -rotate-2 items-center gap-3 rounded-2xl bg-white p-3 pr-5 text-slate-800 shadow-xl sm:-left-10">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent-100 text-accent-600"><Users size={20} /></div>
              <div>
                <p className="text-sm font-semibold">{STUDY_PARTNERS.length} study partners</p>
                <p className="text-xs text-slate-500">looking for a group this week</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-4 py-10 sm:px-6 md:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.label} className="text-center">
              <p className="text-3xl font-extrabold text-brand-700">{s.value}</p>
              <p className="mt-1 text-sm text-slate-500">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-20">
        <div className="text-center">
          <p className="text-sm font-semibold text-brand-600">How it works</p>
          <h2 className="mt-2 text-3xl font-extrabold">From stuck to understood in 3 steps</h2>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {STEPS.map((s, i) => (
            <div key={s.title} className="card relative p-6">
              <span className="absolute right-5 top-4 text-5xl font-extrabold text-slate-100">{i + 1}</span>
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-600 text-white">
                <s.icon size={22} />
              </div>
              <h3 className="mt-4 text-lg font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Benefits per audience */}
      <section className="bg-white py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="text-center">
            <p className="text-sm font-semibold text-brand-600">Who benefits</p>
            <h2 className="mt-2 text-3xl font-extrabold">Good for learners, tutors and the university</h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {AUDIENCES.map((a) => (
              <div key={a.title} className="rounded-2xl border border-slate-200 p-6">
                <div className={`flex h-12 w-12 items-center justify-center rounded-xl text-white ${a.color}`}>
                  <a.icon size={22} />
                </div>
                <h3 className="mt-4 text-xl font-semibold">{a.title}</h3>
                <ul className="mt-4 space-y-3">
                  {a.points.map((p) => (
                    <li key={p} className="flex gap-2 text-sm text-slate-600">
                      <span className="mt-0.5 text-emerald-500">✓</span> {p}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Price comparison + goals */}
      <section className="mx-auto grid max-w-6xl gap-6 px-4 py-16 sm:px-6 md:grid-cols-2 md:py-20">
        <div className="card p-6 sm:p-8">
          <h3 className="text-xl font-semibold">What does one hour of help cost?</h3>
          <div className="mt-6 space-y-5">
            {[
              { label: 'Commercial tutoring service', price: PRICING.commercialRange, width: 'w-full', color: 'bg-slate-300' },
              { label: 'Brainbridge peer tutor', price: `≈ ${euro(12.5)}`, width: 'w-[30%]', color: 'bg-brand-600' },
              { label: 'Brainbridge, first-years with TU/e subsidy', price: `≈ ${euro(10)}`, width: 'w-[23%]', color: 'bg-accent-400' },
            ].map((r) => (
              <div key={r.label}>
                <div className="mb-1.5 flex justify-between text-sm">
                  <span className="text-slate-600">{r.label}</span>
                  <span className="font-semibold">{r.price}</span>
                </div>
                <div className="h-3 rounded-full bg-slate-100">
                  <div className={`h-3 rounded-full ${r.width} ${r.color}`} />
                </div>
              </div>
            ))}
          </div>
          <p className="mt-6 text-xs text-slate-500">Indicative prices per hour. Tutors set their own rate between €10 and €16.</p>
        </div>
        <div className="card p-6 sm:p-8">
          <h3 className="text-xl font-semibold">Why we built Brainbridge</h3>
          <div className="mt-6 space-y-5">
            {[
              { icon: TrendingUp, title: 'Better grades', text: 'Targeted help from someone who knows exactly how the exam works.' },
              { icon: Smile, title: 'Better well-being', text: 'Less stress, more confidence, and nobody has to study alone.' },
              { icon: HeartHandshake, title: 'A stronger community', text: 'Students helping students, across years and programmes.' },
            ].map((g) => (
              <div key={g.title} className="flex gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                  <g.icon size={20} />
                </div>
                <div>
                  <p className="font-semibold">{g.title}</p>
                  <p className="text-sm text-slate-600">{g.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-brand-50 py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="text-center text-3xl font-extrabold">What students say</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((t) => (
              <figure key={t.name} className="card p-6">
                <Quote size={24} className="text-brand-300" />
                <blockquote className="mt-3 text-slate-700">{t.quote}</blockquote>
                <figcaption className="mt-4 text-sm font-semibold text-slate-500">{t.name}</figcaption>
              </figure>
            ))}
          </div>
          <p className="mt-6 text-center text-xs text-slate-400">Illustrative quotes for this prototype.</p>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-4 pt-16 sm:px-6">
        <div className="flex flex-col items-center gap-6 rounded-3xl bg-slate-900 px-6 py-12 text-center sm:px-12">
          <h2 className="text-3xl font-extrabold !text-white">Ready to cross the bridge?</h2>
          <p className="max-w-xl text-slate-300">
            Join as a learner, a tutor or both. It takes less than a minute, and finding study partners is always free.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button to="/login?mode=signup" variant="accent" size="lg">Create free account</Button>
            <Button to="/courses" variant="secondary" size="lg">Browse courses</Button>
          </div>
        </div>
      </section>
    </>
  )
}
