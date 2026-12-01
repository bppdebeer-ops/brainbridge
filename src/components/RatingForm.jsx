import { useState } from 'react'
import { CheckCircle2 } from 'lucide-react'
import StarRating from './StarRating'
import { Button } from './ui'

export default function RatingForm({ session, tutorName, onSubmit }) {
  const [rating, setRating] = useState(0)
  const [feedback, setFeedback] = useState('')

  if (session.rating) {
    return (
      <div className="mt-4 rounded-xl bg-emerald-50 p-4 text-sm">
        <div className="flex items-center gap-2 font-medium text-emerald-800">
          <CheckCircle2 size={16} /> Your feedback
          <StarRating value={session.rating} size={14} />
        </div>
        {session.feedback && <p className="mt-1 text-emerald-900/80">"{session.feedback}"</p>}
      </div>
    )
  }

  return (
    <form
      className="mt-4 rounded-xl bg-slate-50 p-4"
      onSubmit={(e) => {
        e.preventDefault()
        if (rating) onSubmit(rating, feedback.trim())
      }}
    >
      <p className="text-sm font-medium">How was your session with {tutorName.split(' ')[0]}?</p>
      <div className="mt-2">
        <StarRating value={rating} onChange={setRating} size={24} />
      </div>
      <textarea
        className="input mt-3 min-h-20 resize-y"
        placeholder="What went well? What could be better? (optional)"
        value={feedback}
        onChange={(e) => setFeedback(e.target.value)}
      />
      <div className="mt-3 flex justify-end">
        <Button type="submit" size="sm" disabled={!rating}>Submit feedback</Button>
      </div>
    </form>
  )
}
