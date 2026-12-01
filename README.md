# Brainbridge

**Peer tutoring and study partners for university students. Launch market: TU/e, Eindhoven.**

Brainbridge matches students who need help with a course to fellow students who passed that course with a high grade (8.0 or higher). Learners pay a small fee per session. Tutors earn an hourly fee, or can choose tutoring credits to spend on help with their own courses. Students can also find study partners for the same course. In the future, a collaboration with the university (e.g. study rooms or subsidised sessions for first-year students) could be explored. No such partnership exists today.

**Goal:** better grades and well-being, less loneliness through studying together, and better study progression for the university.

> This repository contains a **clickable prototype** made for a university assignment pitch. It has no backend, no real authentication and no real payments. **All tutors, students, reviews, prices and bookings are fictional examples**, and the site says so in a banner on every page. The demo state (bookings, ratings, requests) is stored in your browser's `localStorage`, and you can reset it with "Reset demo data" in the footer.

## Demo flow (about 3 minutes)

1. **Landing page.** Read what Brainbridge is, how it works and who benefits. Search for "calculus".
2. **Course search.** Filter by department, or search by code or name (e.g. `2WBB0`, `2IP90`).
3. **Tutor matching.** See each tutor's grade, rating, price and availability. Filter by day or time of day and change the sort order.
4. **Book a session.** Choose a time slot, duration and location (online or an example campus study room), optionally apply the proposed first-year discount, then pay with mock iDEAL, card or *tutoring credits*.
5. **Log in.** You are asked to log in when booking. Click *Continue as demo student*, or sign up with any `@student.tue.nl` address and choose the role learner, tutor or both.
6. **Dashboard.**
   - *As learner:* upcoming sessions (you can cancel) and past sessions with a star-rating and feedback form.
   - *As tutor:* earnings overview, credit balance, payout preference and upcoming sessions you teach.
7. **Study partners.** Filter by course and study style, then send a request.

## Tech stack

- [React](https://react.dev) and [Vite](https://vite.dev)
- [React Router](https://reactrouter.com), using `HashRouter` so routes work on GitHub Pages
- [Tailwind CSS v4](https://tailwindcss.com)
- [lucide-react](https://lucide.dev) icons

## Project structure

```
src/
├── components/      Reusable UI: Navbar, Footer, TutorCard, CourseCard, PartnerCard,
│                    SessionCard, RatingForm, StarRating, ui.jsx (Button, Badge, …)
├── context/         AppContext: fake login, bookings, ratings, credits (localStorage)
├── data/
│   └── mockData.js  ALL mock data: courses, tutors, study partners, rooms, sessions, pricing
├── pages/           Landing, Login, CourseSearch, TutorMatching, BookSession,
│                    StudyPartners, Dashboard, NotFound
├── App.jsx          Routes
├── main.jsx         Entry point
└── index.css        Tailwind and theme (colours, font)
```

## Run locally

Requirements: [Node.js](https://nodejs.org) 20.19 or newer.

```bash
npm install
npm run dev
```

Then open http://localhost:5173.

Other scripts:

```bash
npm run build     # production build in dist/
npm run preview   # serve the production build locally
```

## Deployment

A **GitHub Pages** workflow is included in [.github/workflows/deploy.yml](.github/workflows/deploy.yml). Automatic deploys on push are currently **switched off**. Uncomment the `push` trigger in that file to deploy automatically on every push to `main`. Production builds use the base path `/brainbridge/` (see `vite.config.js`).

## Disclaimer

All names, grades, reviews, prices and figures are fictional and for illustration only. Course codes and names are examples and may not match the official course catalogue. Brainbridge is an independent student project and is not affiliated with or endorsed by Eindhoven University of Technology (TU/e).
