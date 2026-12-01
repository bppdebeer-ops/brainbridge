import { useMemo, useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import {
  ArrowLeft, Building2, CalendarCheck, CheckCircle2, Coins, CreditCard, Landmark, Loader2, Lock, MapPin, Video,
} from 'lucide-react'
import { Avatar, Badge, Button, StepIndicator } from '../components/ui'
import NotFound from './NotFound'
import { useApp } from '../context/AppContext'
import {
  STUDY_ROOMS, WEEK, endTime, euro, formatDate, getCourse, getRoom, getTutor, priceFor, tutorGrade, tutorSlots,
} from '../data/mockData'

const DURATIONS = [1, 1.5, 2]
const BANKS = ['ING', 'Rabobank', 'ABN AMRO', 'ASN Bank', 'bunq', 'Triodos']

export default function BookSession() {
  const { tutorId } = useParams()
  const [params] = useSearchParams()
  const tutor = getTutor(tutorId)
  const { user, isTutor, credits, learnerSessions, bookSession } = useApp()

  const courseCode = tutor && (tutor.courses.some((c) => c.code === params.get('course')) ? params.get('course') : tutor.courses[0].code)
  const course = getCourse(courseCode)

  const [step, setStep] = useState(0)
  const [slotId, setSlotId] = useState(null)
  const [duration, setDuration] = useState(1)
  const [roomId, setRoomId] = useState('online')
  const [subsidy, setSubsidy] = useState(false)
  const [topic, setTopic] = useState('')
  const [method, setMethod] = useState('ideal')
  const [bank, setBank] = useState(BANKS[0])
  const [paying, setPaying] = useState(false)

  const booked = useMemo(
    () => new Set(learnerSessions.filter((s) => s.tutorId === tutorId).map((s) => `${s.date}T${s.time}`)),
    [learnerSessions, tutorId],
  )
  const slots = useMemo(() => (tutor ? tutorSlots(tutor) : []), [tutor])

  if (!tutor) return <NotFound />

  const slot = slots.find((s) => s.id === slotId)
  const room = getRoom(roomId)
  const price = priceFor(tutor, duration, subsidy)
  const canUseCredits = isTutor && credits >= duration
  const paidWithCredits = method === 'credits' && canUseCredits

  const pay = () => {
    setPaying(true)
    setTimeout(() => {
      bookSession({
        tutorId, courseCode, date: slot.date, time: slot.time, duration, roomId, topic,
        price: paidWithCredits ? 0 : price.total, paidWithCredits,
      })
      setPaying(false)
      setStep(2)
    }, 1400)
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <Link to={`/courses/${courseCode}`} className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-slate-800">
        <ArrowLeft size={16} /> Back to tutors for {courseCode}
      </Link>
      <h1 className="mt-3 text-2xl font-extrabold sm:text-3xl">Book a session</h1>
      <div className="mt-6 max-w-xl">
        <StepIndicator steps={['Time & place', 'Payment', 'Confirmed']} current={step} />
      </div>

      {step === 2 ? (
        <Confirmation tutor={tutor} course={course} slot={slot} duration={duration} room={room} price={paidWithCredits ? null : price.total} credits={paidWithCredits ? duration : 0} />
      ) : (
        <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_340px]">
          <div className="space-y-6">
            {step === 0 && (
              <>
                {/* Time slot */}
                <section className="card p-5 sm:p-6">
                  <h2 className="flex items-center gap-2 text-lg font-semibold"><CalendarCheck size={20} className="text-brand-600" /> Pick a time slot</h2>
                  <p className="mt-1 text-sm text-slate-500">{tutor.name.split(' ')[0]}'s availability next week.</p>
                  <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
                    {WEEK.map((d) => {
                      const daySlots = slots.filter((s) => s.dayKey === d.key)
                      return (
                        <div key={d.key} className="rounded-xl bg-slate-50 p-2">
                          <p className="text-center text-xs font-semibold text-slate-500">{d.key}</p>
                          <p className="mb-2 text-center text-xs text-slate-400">{formatDate(d.date).split(' ').slice(1).join(' ')}</p>
                          <div className="space-y-1.5">
                            {daySlots.length ? daySlots.map((s) => {
                              const taken = booked.has(s.id)
                              return (
                                <button
                                  key={s.id}
                                  disabled={taken}
                                  onClick={() => setSlotId(s.id)}
                                  className={`w-full rounded-lg py-1.5 text-sm font-semibold transition ${
                                    slotId === s.id
                                      ? 'bg-brand-600 text-white shadow'
                                      : taken
                                        ? 'cursor-not-allowed bg-slate-100 text-slate-300 line-through'
                                        : 'bg-white text-brand-700 ring-1 ring-brand-200 hover:bg-brand-50'
                                  }`}
                                >
                                  {s.time}
                                </button>
                              )
                            }) : <p className="py-1.5 text-center text-xs text-slate-300">–</p>}
                          </div>
                        </div>
                      )
                    })}
                  </div>
                  <div className="mt-5">
                    <span className="label">Duration</span>
                    <div className="flex gap-2">
                      {DURATIONS.map((d) => (
                        <button
                          key={d}
                          onClick={() => setDuration(d)}
                          className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${duration === d ? 'bg-brand-600 text-white' : 'bg-white ring-1 ring-slate-200 hover:ring-slate-300'}`}
                        >
                          {d === 1 ? '1 hour' : `${d} hours`}
                        </button>
                      ))}
                    </div>
                  </div>
                </section>

                {/* Location */}
                <section className="card p-5 sm:p-6">
                  <h2 className="flex items-center gap-2 text-lg font-semibold"><MapPin size={20} className="text-brand-600" /> Choose a location</h2>
                  <p className="mt-1 text-sm text-slate-500">Meet online or in a study room on campus. The rooms below are examples.</p>
                  <div className="mt-5 grid gap-3 sm:grid-cols-2">
                    {STUDY_ROOMS.map((r) => (
                      <button
                        key={r.id}
                        onClick={() => setRoomId(r.id)}
                        className={`flex gap-3 rounded-xl border-2 p-4 text-left transition ${roomId === r.id ? 'border-brand-600 bg-brand-50' : 'border-slate-200 hover:border-slate-300'}`}
                      >
                        <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${r.id === 'online' ? 'bg-sky-100 text-sky-600' : 'bg-emerald-100 text-emerald-600'}`}>
                          {r.id === 'online' ? <Video size={20} /> : <Building2 size={20} />}
                        </div>
                        <div>
                          <p className="text-sm font-semibold">{r.name}</p>
                          <p className="mt-0.5 text-xs text-slate-500">
                            {r.capacity ? `Up to ${r.capacity} people · ` : ''}{r.features.join(' · ')}
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>
                </section>

                <section className="card p-5 sm:p-6">
                  <label className="label" htmlFor="topic">What do you want to work on? <span className="font-normal text-slate-400">(optional)</span></label>
                  <textarea
                    id="topic"
                    className="input min-h-20"
                    placeholder="e.g. Taylor series and the practice exam of 2025"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                  />
                  <label className="mt-4 flex cursor-pointer items-start gap-3 rounded-xl bg-accent-100/60 p-3 text-sm">
                    <input type="checkbox" className="mt-0.5 h-4 w-4 accent-brand-600" checked={subsidy} onChange={(e) => setSubsidy(e.target.checked)} />
                    <span>
                      <b>I'm a first-year student.</b> Apply a first-year discount (−{euro(2.5)} per hour). This is a <i>proposed</i> idea, only possible if a university partner joins.
                    </span>
                  </label>
                </section>
              </>
            )}

            {step === 1 && (
              <section className="card p-5 sm:p-6">
                <h2 className="flex items-center gap-2 text-lg font-semibold"><Lock size={18} className="text-emerald-600" /> Payment</h2>
                <p className="mt-1 text-sm text-slate-500">This is a mock payment. No money will be charged.</p>

                <div className="mt-5 space-y-3">
                  {[
                    { key: 'ideal', icon: Landmark, title: 'iDEAL', text: 'Pay directly from your Dutch bank account' },
                    { key: 'card', icon: CreditCard, title: 'Credit / debit card', text: 'Visa, Mastercard, Maestro' },
                    { key: 'credits', icon: Coins, title: 'Tutoring credits', text: isTutor ? `You have ${credits} credits · this session costs ${duration}` : 'Become a tutor to earn credits', disabled: !canUseCredits },
                  ].map((m) => (
                    <label
                      key={m.key}
                      className={`flex items-center gap-3 rounded-xl border-2 p-4 transition ${
                        m.disabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'
                      } ${method === m.key ? 'border-brand-600 bg-brand-50' : 'border-slate-200'}`}
                    >
                      <input type="radio" name="method" className="h-4 w-4 accent-brand-600" disabled={m.disabled} checked={method === m.key} onChange={() => setMethod(m.key)} />
                      <m.icon size={22} className="text-slate-500" />
                      <div>
                        <p className="text-sm font-semibold">{m.title}</p>
                        <p className="text-xs text-slate-500">{m.text}</p>
                      </div>
                    </label>
                  ))}
                </div>

                {method === 'ideal' && (
                  <div className="mt-5">
                    <label className="label" htmlFor="bank">Choose your bank</label>
                    <select id="bank" className="input" value={bank} onChange={(e) => setBank(e.target.value)}>
                      {BANKS.map((b) => <option key={b}>{b}</option>)}
                    </select>
                  </div>
                )}
                {method === 'card' && (
                  <div className="mt-5 grid gap-3 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <label className="label">Card number</label>
                      <input className="input" defaultValue="4242 4242 4242 4242" />
                    </div>
                    <div>
                      <label className="label">Expiry</label>
                      <input className="input" defaultValue="12/28" />
                    </div>
                    <div>
                      <label className="label">CVC</label>
                      <input className="input" defaultValue="123" />
                    </div>
                  </div>
                )}
                {method === 'credits' && (
                  <p className="mt-5 rounded-xl bg-emerald-50 p-4 text-sm text-emerald-800">
                    {duration} credit{duration !== 1 && 's'} will be deducted. You'll have {credits - duration} left. Earned by helping others, spent on getting help.
                  </p>
                )}
              </section>
            )}
          </div>

          {/* Summary */}
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="card p-5">
              <div className="flex items-center gap-3">
                <Avatar initials={tutor.initials} color={tutor.color} />
                <div>
                  <p className="font-semibold">{tutor.name}</p>
                  <p className="text-xs text-slate-500">★ {tutor.rating} · Grade {tutorGrade(tutor, courseCode)} for {courseCode}</p>
                </div>
              </div>
              <dl className="mt-5 space-y-2 border-t border-slate-100 pt-4 text-sm">
                <Row label="Course" value={`${courseCode} ${course.name}`} />
                <Row label="When" value={slot ? `${formatDate(slot.date)}, ${slot.time}–${endTime(slot.time, duration)}` : <span className="text-slate-400">Pick a slot</span>} />
                <Row label="Where" value={room.name} />
              </dl>
              <dl className="mt-4 space-y-2 border-t border-slate-100 pt-4 text-sm">
                <Row label={`${euro(tutor.rate)} × ${duration} h`} value={euro(price.base)} />
                {subsidy && <Row label="First-year discount" value={<span className="text-emerald-600">−{euro(price.discount)}</span>} />}
                <Row label="Service fee" value={euro(price.fee)} />
                <div className="flex justify-between border-t border-slate-100 pt-3 text-base font-bold">
                  <span>Total</span>
                  <span>{paidWithCredits && step === 1 ? `${duration} credits` : euro(price.total)}</span>
                </div>
              </dl>

              {step === 0 ? (
                <Button className="mt-5 w-full" size="lg" disabled={!slot} onClick={() => setStep(1)}>
                  Continue to payment
                </Button>
              ) : (
                <>
                  <Button className="mt-5 w-full" size="lg" variant="success" disabled={paying} onClick={pay}>
                    {paying ? <><Loader2 size={18} className="animate-spin" /> Processing…</> : <><Lock size={16} /> {paidWithCredits ? 'Confirm with credits' : `Pay ${euro(price.total)}`}</>}
                  </Button>
                  <button className="mt-3 w-full text-sm font-medium text-slate-500 hover:text-slate-800" onClick={() => setStep(0)} disabled={paying}>
                    ← Change time or place
                  </button>
                </>
              )}
              <p className="mt-4 text-center text-xs text-slate-400">Free cancellation up to 24 hours before the session.</p>
            </div>
            {user && <p className="mt-3 text-center text-xs text-slate-400">Booking as {user.email}</p>}
          </aside>
        </div>
      )}
    </div>
  )
}

function Row({ label, value }) {
  return (
    <div className="flex justify-between gap-4">
      <dt className="text-slate-500">{label}</dt>
      <dd className="text-right font-medium">{value}</dd>
    </div>
  )
}

function Confirmation({ tutor, course, slot, duration, room, price, credits }) {
  return (
    <div className="card mx-auto mt-8 max-w-xl p-6 text-center sm:p-10">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
        <CheckCircle2 size={36} />
      </div>
      <h2 className="mt-5 text-2xl font-extrabold">Demo booking confirmed!</h2>
      <p className="mt-2 text-slate-600">
        In the real app, {tutor.name.split(' ')[0]} would now be notified. This is a demo, so nobody was contacted and nothing was paid.
      </p>
      <div className="mt-6 space-y-2 rounded-2xl bg-slate-50 p-5 text-left text-sm">
        <Row label="Course" value={`${course.code} ${course.name}`} />
        <Row label="Tutor" value={tutor.name} />
        <Row label="When" value={`${formatDate(slot.date)}, ${slot.time}–${endTime(slot.time, duration)}`} />
        <Row label="Where" value={room.name} />
        <Row label="Paid (demo)" value={price !== null ? euro(price) : <Badge color="green">{credits} credits</Badge>} />
      </div>
      <p className="mt-4 text-xs text-slate-400">A confirmation e-mail and calendar invite would be sent in the real app.</p>
      <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
        <Button to="/dashboard">Go to dashboard</Button>
        <Button to={`/partners?course=${course.code}`} variant="secondary">Find study partners</Button>
      </div>
    </div>
  )
}
