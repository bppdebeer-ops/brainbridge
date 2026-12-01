import { createContext, useContext, useEffect, useState } from 'react'
import { INITIAL_LEARNER_SESSIONS, INITIAL_TUTOR_SESSIONS } from '../data/mockData'

// Everything the demo "remembers" (login, bookings, ratings, requests).
// It is saved in localStorage so a page refresh doesn't reset the demo.
const STORAGE_KEY = 'brainbridge-demo-v1'

const initialState = {
  user: null, // { name, email, role: 'learner' | 'tutor' | 'both', program }
  learnerSessions: INITIAL_LEARNER_SESSIONS,
  tutorSessions: INITIAL_TUTOR_SESSIONS,
  sentRequests: [], // ids of study partners a request was sent to
  credits: 6, // tutoring credits balance of the demo user
  payoutMode: 'cash', // 'cash' | 'credits' | 'mix'
}

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? { ...initialState, ...JSON.parse(raw) } : initialState
  } catch {
    return initialState
  }
}

const AppContext = createContext(null)

export function AppProvider({ children }) {
  const [state, setState] = useState(load)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  }, [state])

  const update = (patch) => setState((s) => ({ ...s, ...(typeof patch === 'function' ? patch(s) : patch) }))

  const actions = {
    login: (user) => update({ user }),
    logout: () => update({ user: null }),
    setRole: (role) => update((s) => ({ user: { ...s.user, role } })),
    bookSession: (session) =>
      update((s) => ({
        learnerSessions: [{ ...session, id: `b${Date.now()}`, status: 'upcoming' }, ...s.learnerSessions],
        credits: session.paidWithCredits ? s.credits - session.duration : s.credits,
      })),
    cancelSession: (id) =>
      update((s) => {
        const session = s.learnerSessions.find((x) => x.id === id)
        return {
          learnerSessions: s.learnerSessions.filter((x) => x.id !== id),
          credits: session?.paidWithCredits ? s.credits + session.duration : s.credits,
        }
      }),
    rateSession: (id, rating, feedback) =>
      update((s) => ({
        learnerSessions: s.learnerSessions.map((x) => (x.id === id ? { ...x, rating, feedback } : x)),
      })),
    sendRequest: (partnerId) =>
      update((s) => ({ sentRequests: s.sentRequests.includes(partnerId) ? s.sentRequests : [...s.sentRequests, partnerId] })),
    setPayoutMode: (payoutMode) => update({ payoutMode }),
    resetDemo: () => {
      localStorage.removeItem(STORAGE_KEY)
      setState(initialState)
    },
  }

  const isLearner = state.user && (state.user.role === 'learner' || state.user.role === 'both')
  const isTutor = state.user && (state.user.role === 'tutor' || state.user.role === 'both')

  return <AppContext.Provider value={{ ...state, ...actions, isLearner, isTutor }}>{children}</AppContext.Provider>
}

export function useApp() {
  return useContext(AppContext)
}
