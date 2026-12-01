import { useState } from 'react'
import { Star } from 'lucide-react'

// Read-only when `onChange` is not passed, interactive otherwise.
export default function StarRating({ value = 0, onChange, size = 16 }) {
  const [hover, setHover] = useState(0)
  const shown = hover || value
  return (
    <div className="flex items-center gap-0.5" onMouseLeave={() => setHover(0)}>
      {[1, 2, 3, 4, 5].map((n) => {
        const filled = n <= Math.round(shown)
        const star = <Star size={size} className={filled ? 'fill-accent-400 text-accent-400' : 'fill-slate-200 text-slate-200'} />
        if (!onChange) return <span key={n}>{star}</span>
        return (
          <button
            key={n}
            type="button"
            onMouseEnter={() => setHover(n)}
            onClick={() => onChange(n)}
            className="rounded p-0.5 transition hover:scale-110"
            aria-label={`${n} star${n > 1 ? 's' : ''}`}
          >
            {star}
          </button>
        )
      })}
    </div>
  )
}
