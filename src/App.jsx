import { useEffect } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import DemoBanner from './components/DemoBanner'
import Landing from './pages/Landing'
import Login from './pages/Login'
import CourseSearch from './pages/CourseSearch'
import TutorMatching from './pages/TutorMatching'
import BookSession from './pages/BookSession'
import StudyPartners from './pages/StudyPartners'
import Dashboard from './pages/Dashboard'
import NotFound from './pages/NotFound'
import { useApp } from './context/AppContext'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

// Pages that need a (fake) logged-in user send you to /login first.
function RequireLogin({ children }) {
  const { user } = useApp()
  const location = useLocation()
  if (!user) return <Navigate to={`/login?next=${encodeURIComponent(location.pathname + location.search)}`} replace />
  return children
}

export default function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <ScrollToTop />
      <Navbar />
      <DemoBanner />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/courses" element={<CourseSearch />} />
          <Route path="/courses/:code" element={<TutorMatching />} />
          <Route path="/book/:tutorId" element={<RequireLogin><BookSession /></RequireLogin>} />
          <Route path="/partners" element={<StudyPartners />} />
          <Route path="/dashboard" element={<RequireLogin><Dashboard /></RequireLogin>} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
