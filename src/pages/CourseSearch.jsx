import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Search, SearchX } from 'lucide-react'
import CourseCard from '../components/CourseCard'
import { Button, EmptyState, PageHeader } from '../components/ui'
import { COURSES, DEPARTMENTS } from '../data/mockData'

const POPULAR = ['2WBB0', '2DBI00', '2IP90', '5EIA0', '4WBB0']

export default function CourseSearch() {
  const [params, setParams] = useSearchParams()
  const query = params.get('q') || ''
  const [department, setDepartment] = useState('All')

  const setQuery = (q) => setParams(q ? { q } : {}, { replace: true })

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    return COURSES.filter(
      (c) =>
        (department === 'All' || c.department === department) &&
        (!q || c.code.toLowerCase().includes(q) || c.name.toLowerCase().includes(q)),
    )
  }, [query, department])

  return (
    <>
      <PageHeader
        eyebrow="Step 1 · Find your course"
        title="Which course do you need help with?"
        subtitle="Search by course code or name. On Brainbridge, only students who passed a course with an 8.0 or higher can tutor it. The courses and tutors in this demo are examples."
      >
        <div className="relative mt-6 max-w-2xl">
          <Search size={20} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            autoFocus
            className="input !rounded-2xl !py-3.5 !pl-12 text-base"
            placeholder="e.g. 2WBB0, Calculus, Programming…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-2 text-sm">
          <span className="text-slate-500">Popular:</span>
          {POPULAR.map((code) => (
            <button key={code} onClick={() => setQuery(code)} className="rounded-full bg-slate-100 px-3 py-1 font-mono text-xs font-semibold text-slate-700 hover:bg-brand-100 hover:text-brand-700">
              {code}
            </button>
          ))}
        </div>
      </PageHeader>

      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <div className="-mx-4 mb-6 flex gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:flex-wrap sm:px-0">
          {['All', ...DEPARTMENTS].map((d) => (
            <button
              key={d}
              onClick={() => setDepartment(d)}
              className={`shrink-0 rounded-full px-3.5 py-1.5 text-sm font-medium transition ${
                department === d ? 'bg-brand-600 text-white' : 'bg-white text-slate-600 ring-1 ring-slate-200 hover:ring-slate-300'
              }`}
            >
              {d}
            </button>
          ))}
        </div>

        <p className="mb-4 text-sm text-slate-500">{results.length} course{results.length !== 1 && 's'} found</p>

        {results.length ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {results.map((c) => <CourseCard key={c.code} course={c} />)}
          </div>
        ) : (
          <EmptyState
            icon={SearchX}
            title="No courses found"
            text="Try another code or name. This demo only contains a small set of example courses."
            action={<Button variant="secondary" onClick={() => { setQuery(''); setDepartment('All') }}>Clear search</Button>}
          />
        )}
      </div>
    </>
  )
}
