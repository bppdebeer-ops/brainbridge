import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { HeartHandshake, UserX } from 'lucide-react'
import PartnerCard from '../components/PartnerCard'
import { Button, EmptyState, PageHeader } from '../components/ui'
import { useApp } from '../context/AppContext'
import { COURSES, STUDY_PARTNERS, getCourse } from '../data/mockData'

const STYLES = ['All styles', ...new Set(STUDY_PARTNERS.map((s) => s.style))]

export default function StudyPartners() {
  const [params, setParams] = useSearchParams()
  const courseCode = params.get('course') || ''
  const [style, setStyle] = useState(STYLES[0])
  const { sentRequests } = useApp()
  const course = getCourse(courseCode)

  const results = useMemo(
    () =>
      STUDY_PARTNERS.filter(
        (s) => (!courseCode || s.courses.includes(courseCode)) && (style === STYLES[0] || s.style === style),
      ),
    [courseCode, style],
  )

  return (
    <>
      <PageHeader
        eyebrow="Study partners · always free"
        title={course ? `Study ${course.code} ${course.name} together` : 'Find people to study with'}
        subtitle="Studying together keeps you motivated and makes campus feel a lot less lonely. Send a request and agree on a time and place."
      >
        <div className="mt-6 grid max-w-2xl gap-3 sm:grid-cols-2">
          <div>
            <label className="label" htmlFor="course">Course</label>
            <select
              id="course"
              className="input"
              value={courseCode}
              onChange={(e) => setParams(e.target.value ? { course: e.target.value } : {}, { replace: true })}
            >
              <option value="">All courses</option>
              {COURSES.map((c) => <option key={c.code} value={c.code}>{c.code} · {c.name}</option>)}
            </select>
          </div>
          <div>
            <label className="label" htmlFor="style">Study style</label>
            <select id="style" className="input" value={style} onChange={(e) => setStyle(e.target.value)}>
              {STYLES.map((s) => <option key={s}>{s}</option>)}
            </select>
          </div>
        </div>
      </PageHeader>

      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <p className="text-sm text-slate-500">{results.length} example profile{results.length !== 1 && 's'} · fictional students for demo purposes</p>
          {sentRequests.length > 0 && (
            <p className="flex items-center gap-1.5 text-sm font-medium text-emerald-700">
              <HeartHandshake size={16} /> {sentRequests.length} request{sentRequests.length !== 1 && 's'} sent
            </p>
          )}
        </div>

        {results.length ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {results.map((p) => <PartnerCard key={p.id} partner={p} highlightCourse={courseCode} />)}
          </div>
        ) : (
          <EmptyState
            icon={UserX}
            title="Nobody here yet"
            text="No example profiles for this selection. In the full version you could post your own study-partner request."
            action={<Button variant="secondary" onClick={() => { setParams({}); setStyle(STYLES[0]) }}>Show all students</Button>}
          />
        )}

        {course && (
          <div className="mt-10 flex flex-col items-center justify-between gap-4 rounded-2xl bg-brand-50 p-6 sm:flex-row">
            <p className="text-sm text-brand-900">
              <b>Stuck together?</b> See tutors who passed {course.code} with an 8.0 or higher.
            </p>
            <Button to={`/courses/${course.code}`} size="sm">See tutors for {course.code}</Button>
          </div>
        )}
      </div>
    </>
  )
}
