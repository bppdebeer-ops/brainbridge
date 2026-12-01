import { Check, Clock, MapPin, Send, Sparkles } from 'lucide-react'
import { Avatar, Badge, Button } from './ui'
import { useApp } from '../context/AppContext'

export default function PartnerCard({ partner, highlightCourse }) {
  const { sentRequests, sendRequest } = useApp()
  const sent = sentRequests.includes(partner.id)
  return (
    <article className="card flex flex-col p-5">
      <div className="flex items-center gap-3">
        <Avatar initials={partner.initials} color={partner.color} />
        <div className="min-w-0">
          <h3 className="flex flex-wrap items-center gap-2 font-semibold">{partner.name} <Badge>Example</Badge></h3>
          <p className="truncate text-sm text-slate-500">{partner.program} · Year {partner.year}</p>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {partner.courses.map((c) => (
          <Badge key={c} color={c === highlightCourse ? 'brand' : 'slate'} className="font-mono">{c}</Badge>
        ))}
      </div>

      <p className="mt-3 flex-1 text-sm text-slate-600">{partner.bio}</p>

      <ul className="mt-4 space-y-1.5 text-sm text-slate-600">
        <li className="flex items-center gap-2"><Sparkles size={15} className="text-accent-500" /> {partner.style}</li>
        <li className="flex items-center gap-2"><Clock size={15} className="text-brand-500" /> {partner.availability.join(', ')}</li>
        <li className="flex items-center gap-2"><MapPin size={15} className="text-rose-500" /> Prefers {partner.location}</li>
      </ul>

      <Button
        className="mt-5 w-full"
        variant={sent ? 'success' : 'primary'}
        onClick={() => sendRequest(partner.id)}
        disabled={sent}
      >
        {sent ? <><Check size={16} /> Request sent</> : <><Send size={16} /> Send request</>}
      </Button>
    </article>
  )
}
