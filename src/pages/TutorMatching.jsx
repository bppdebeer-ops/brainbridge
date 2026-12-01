import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, CalendarX2, SlidersHorizontal, Users } from 'lucide-react'
import TutorCard from '../components/TutorCard'
import { Button, EmptyState, PageHeader } from '../components/ui'
import NotFound from './NotFound'
import { PARTS_OF_DAY, WEEK, getCourse, partnersForCourse, tutorGrade, tutorSlots, tutorsForCourse } from '../data/mockData'

const SORTS = {
  best: { label: 'Best match', fn: (a, b) => b.score - a.score },
  rating: { label: 'Highest rating', fn: (a, b) => b.tutor.rating - a.tutor.rating },
  grade: { label: 'Highest grade', fn: (a, b) => b.grade - a.grade },
  price: { label: 'Lowest price', fn: (a, b) => a.tutor.rate - b.tutor.rate },
}

function Chip({ active, onClick, children }) {
  return (
    <button
      onClick={onClick}
      className={`rounded-full px-3 py-1.5 text-sm font-medium transition ${
        active ? 'bg-brand-600 text-white' : 'bg-white text-slate-600 ring-1 ring-slate-200 hover:ring-slate-300'
      }`}
    >
      {children}
    </button>
  )
}

export default function TutorMatching() {
  const { code } = useParams()
  const course = getCourse(code)
  const [days, setDays] = useState([])
  const [parts, setParts] = useState([])
  const [sort, setSort] = useState('best')
  const [showFilters, setShowFilters] = useState(false)

  const toggle = (list, setList, key) => setList(list.includes(key) ? list.filter((k) => k !== key) : [...list, key])

  const matches = useMemo(() => {
    if (!course) return []
    return tutorsForCourse(code)
      .map((tutor) => {
        const slots = tutorSlots(tutor).filter(
          (s) => (!days.length || days.includes(s.dayKey)) && (!parts.length || parts.includes(s.part)),
        )
        const grade = tutorGrade(tutor, code)
        // Simple "match score": grade and rating matter most, price a bit.
        const score = grade * 2 + tutor.rating * 3 - tutor.rate * 0.3
        return { tutor, slots, grade, score }
      })
      .filter((m) => m.slots.length > 0)
      .sort(SORTS[sort].fn)
  }, [code, course, days, parts, sort])

  if (!course) return <NotFound />

  const partners = partnersForCourse(code).length
  const filtersActive = days.length + parts.length

  return (
    <>
      <PageHeader eyebrow="Step 2 · Choose your tutor" title={<><span className="font-mono text-brand-600">{course.code}</span> {course.name}</>}>
        <p className="mt-2 text-slate-600">
          {course.department} · {course.level} · {course.quarter} · {course.ects} EC
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link to="/courses" className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-slate-800">
            <ArrowLeft size={16} /> All courses
          </Link>
          <Link to={`/partners?course=${code}`} className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-600 hover:text-brand-800">
            <Users size={16} /> Find study partners for {code} →
          </Link>
        </div>
      </PageHeader>

      <div className="mx-auto grid max-w-6xl gap-6 px-4 py-8 sm:px-6 lg:grid-cols-[260px_1fr]">
        {/* Filters */}
        <aside>
          <Button variant="secondary" className="mb-3 w-full lg:hidden" onClick={() => setShowFilters(!showFilters)}>
            <SlidersHorizontal size={16} /> Filters {filtersActive > 0 && `(${filtersActive})`}
          </Button>
          <div className={`card space-y-6 p-5 lg:sticky lg:top-24 lg:block ${showFilters ? 'block' : 'hidden'}`}>
            <div>
              <h3 className="mb-3 text-sm font-semibold">Day (next week)</h3>
              <div className="flex flex-wrap gap-2">
                {WEEK.map((d) => (
                  <Chip key={d.key} active={days.includes(d.key)} onClick={() => toggle(days, setDays, d.key)}>{d.key}</Chip>
                ))}
              </div>
            </div>
            <div>
              <h3 className="mb-3 text-sm font-semibold">Time of day</h3>
              <div className="flex flex-col gap-2">
                {PARTS_OF_DAY.map((p) => (
                  <label key={p.key} className="flex cursor-pointer items-center gap-2 text-sm">
                    <input type="checkbox" className="h-4 w-4 accent-brand-600" checked={parts.includes(p.key)} onChange={() => toggle(parts, setParts, p.key)} />
                    {p.label} <span className="text-slate-400">{p.range}</span>
                  </label>
                ))}
              </div>
            </div>
            <div>
              <h3 className="mb-3 text-sm font-semibold">Sort by</h3>
              <select className="input" value={sort} onChange={(e) => setSort(e.target.value)}>
                {Object.entries(SORTS).map(([k, s]) => <option key={k} value={k}>{s.label}</option>)}
              </select>
            </div>
            {filtersActive > 0 && (
              <button onClick={() => { setDays([]); setParts([]) }} className="text-sm font-medium text-brand-600 hover:text-brand-800">
                Clear filters
              </button>
            )}
          </div>
        </aside>

        {/* Results */}
        <section>
          <p className="mb-4 text-sm text-slate-500">
            {matches.length} example tutor{matches.length !== 1 && 's'} available{filtersActive > 0 && ' for your filters'} · fictional profiles for demo purposes
          </p>
          {matches.length ? (
            <div className="space-y-4">
              {matches.map((m) => <TutorCard key={m.tutor.id} tutor={m.tutor} courseCode={code} slots={m.slots} />)}
            </div>
          ) : (
            <EmptyState
              icon={CalendarX2}
              title="No tutors available at these times"
              text="Try another day or time of day, or find a study partner for this course instead."
              action={<Button variant="secondary" onClick={() => { setDays([]); setParts([]) }}>Clear filters</Button>}
            />
          )}
        </section>
      </div>
    </>
  )
}
