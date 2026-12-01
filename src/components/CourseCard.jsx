import { Link } from 'react-router-dom'
import { ArrowRight, GraduationCap, Users } from 'lucide-react'
import { Badge } from './ui'
import { partnersForCourse, tutorsForCourse } from '../data/mockData'

const DIFFICULTY_COLOR = { Easy: 'green', Medium: 'amber', Hard: 'red' }

export default function CourseCard({ course }) {
  const tutors = tutorsForCourse(course.code).length
  const partners = partnersForCourse(course.code).length
  return (
    <Link
      to={`/courses/${course.code}`}
      className="card group flex flex-col p-5 transition hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-md"
    >
      <div className="flex items-start justify-between gap-3">
        <span className="rounded-lg bg-brand-50 px-2.5 py-1 font-mono text-sm font-bold text-brand-700">{course.code}</span>
        <Badge color={DIFFICULTY_COLOR[course.difficulty]}>{course.difficulty}</Badge>
      </div>
      <h3 className="mt-3 font-semibold leading-snug">{course.name}</h3>
      <p className="mt-1 text-xs text-slate-500">
        {course.department} · {course.level} · {course.quarter} · {course.ects} EC
      </p>
      <div className="mt-4 flex items-center gap-4 border-t border-slate-100 pt-4 text-sm text-slate-600">
        <span className="flex items-center gap-1.5"><GraduationCap size={16} className="text-brand-500" /> {tutors} tutors</span>
        <span className="flex items-center gap-1.5"><Users size={16} className="text-accent-500" /> {partners} partners</span>
        <ArrowRight size={18} className="ml-auto text-slate-300 transition group-hover:translate-x-1 group-hover:text-brand-600" />
      </div>
    </Link>
  )
}
