import { Info } from 'lucide-react'

// Shown on every page so nobody mistakes the example data for real people or offers.
export default function DemoBanner() {
  return (
    <div className="border-b border-amber-200 bg-amber-50 text-amber-900">
      <p className="mx-auto flex max-w-6xl items-start gap-2 px-4 py-2 text-xs sm:items-center sm:px-6 sm:text-sm">
        <Info size={16} className="mt-0.5 shrink-0 sm:mt-0" />
        <span>
          <b>Demo version.</b> All tutors, students, reviews, prices and bookings on this site are fictional examples.
          No real accounts or payments. Brainbridge is a student initiative and is not affiliated with TU/e.
        </span>
      </p>
    </div>
  )
}
