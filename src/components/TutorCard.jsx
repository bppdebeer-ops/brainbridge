import { Award, CalendarDays, Languages, Star } from 'lucide-react'
import { Avatar, Badge, Button } from './ui'
import { euro, formatDate, tutorGrade } from '../data/mockData'

export default function TutorCard({ tutor, courseCode, slots }) {
  const grade = tutorGrade(tutor, courseCode)
  const shown = slots.slice(0, 4)
  return (
    <article className="card flex flex-col gap-5 p-5 sm:flex-row">
      <div className="flex flex-1 gap-4">
        <Avatar initials={tutor.initials} color={tutor.color} size="lg" />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-lg font-semibold">{tutor.name}</h3>
            {tutor.rating >= 4.9 && <Badge color="amber">Top tutor</Badge>}
            <Badge>Example profile</Badge>
          </div>
          <p className="text-sm text-slate-500">{tutor.program} · Year {tutor.year}</p>

          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm">
            <span className="flex items-center gap-1.5 font-semibold text-emerald-700">
              <Award size={16} /> Grade {grade.toFixed(1)} for {courseCode}
            </span>
            <span className="flex items-center gap-1.5">
              <Star size={16} className="fill-accent-400 text-accent-400" />
              <b>{tutor.rating.toFixed(1)}</b>
              <span className="text-slate-500">({tutor.reviews} reviews)</span>
            </span>
            <span className="flex items-center gap-1.5 text-slate-600">
              <Languages size={16} /> {tutor.languages.join(', ')}
            </span>
          </div>

          <p className="mt-3 text-sm text-slate-600">{tutor.bio}</p>

          <div className="mt-4">
            <p className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-slate-500">
              <CalendarDays size={14} /> Available next week
            </p>
            {shown.length ? (
              <div className="flex flex-wrap gap-2">
                {shown.map((s) => (
                  <Badge key={s.id} color="brand">{formatDate(s.date)} · {s.time}</Badge>
                ))}
                {slots.length > shown.length && <Badge>+{slots.length - shown.length} more</Badge>}
              </div>
            ) : (
              <p className="text-sm text-slate-400">No slots match your filter.</p>
            )}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between gap-3 border-t border-slate-100 pt-4 sm:w-44 sm:flex-col sm:items-stretch sm:justify-center sm:border-l sm:border-t-0 sm:pl-5 sm:pt-0">
        <div className="sm:text-center">
          <p className="text-2xl font-extrabold">{euro(tutor.rate)}</p>
          <p className="text-xs text-slate-500">per hour</p>
        </div>
        <Button to={`/book/${tutor.id}?course=${courseCode}`} disabled={!slots.length}>
          Book session
        </Button>
      </div>
    </article>
  )
}
