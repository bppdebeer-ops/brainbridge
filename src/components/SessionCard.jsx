import { CalendarDays, Clock, MapPin, Video } from 'lucide-react'
import { Avatar } from './ui'
import { endTime, formatDate, getCourse, getRoom } from '../data/mockData'

// Generic session row used on both learner and tutor dashboards.
export default function SessionCard({ person, initials, color, courseCode, date, time, duration, roomId, right, children }) {
  const course = getCourse(courseCode)
  const room = getRoom(roomId)
  return (
    <div className="card p-4 sm:p-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <div className="flex flex-1 items-center gap-3">
          <Avatar initials={initials} color={color} />
          <div className="min-w-0">
            <p className="font-semibold">
              <span className="mr-2 rounded bg-brand-50 px-1.5 py-0.5 font-mono text-xs font-bold text-brand-700">{courseCode}</span>
              {course?.name}
            </p>
            <p className="text-sm text-slate-500">with {person}</p>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-1 text-sm text-slate-600 sm:w-64">
          <span className="flex items-center gap-2"><CalendarDays size={15} /> {formatDate(date)}</span>
          <span className="flex items-center gap-2"><Clock size={15} /> {time}–{endTime(time, duration)} ({duration} h)</span>
          <span className="flex items-center gap-2">
            {roomId === 'online' ? <Video size={15} /> : <MapPin size={15} />} {room?.name}
          </span>
        </div>
        {right && <div className="sm:w-36 sm:text-right">{right}</div>}
      </div>
      {children}
    </div>
  )
}
