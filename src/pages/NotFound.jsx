import { Compass } from 'lucide-react'
import { Button, EmptyState } from '../components/ui'

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-20">
      <EmptyState
        icon={Compass}
        title="Page not found"
        text="This bridge doesn't lead anywhere (yet)."
        action={<Button to="/">Back to home</Button>}
      />
    </div>
  )
}
