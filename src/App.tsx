import { lazy, Suspense } from 'react'

import { BrowserRouter, Route, Routes } from 'react-router'

import ErrorBoundary from 'src/components/ErrorBoundary/ErrorBoundary'
import HomeLayout from 'src/layouts/HomeLayout/HomeLayout'
import NumerologyLayout from 'src/layouts/NumerologyLayout/NumerologyLayout'
import NotFoundPage from 'src/pages/NotFoundPage/NotFoundPage'

import './index.css'

// Pages load on demand so each one only brings in its own styles. The dashboard's
// photo background, for example, must not end up on the printed planner.
const HomePage = lazy(() => import('src/pages/HomePage/HomePage'))
const PlannerPage = lazy(() => import('src/pages/PlannerPage/PlannerPage'))
const PythagoreanRoute = lazy(() => import('src/routes/PythagoreanRoute'))
const Base22Route = lazy(() => import('src/routes/Base22Route'))
const EvolutionaryRoute = lazy(() => import('src/routes/EvolutionaryRoute'))
const TantricRoute = lazy(() => import('src/routes/TantricRoute'))

const App = () => (
  <ErrorBoundary>
    <BrowserRouter>
      <Suspense fallback={null}>
        <Routes>
          <Route element={<HomeLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/planner" element={<PlannerPage />} />
          </Route>
          <Route element={<NumerologyLayout />}>
            <Route path="/pitagorica/:section?" element={<PythagoreanRoute />} />
            <Route path="/base-22/:section?" element={<Base22Route />} />
            <Route path="/tantrica" element={<TantricRoute />} />
            <Route path="/evolutiva" element={<EvolutionaryRoute />} />
          </Route>
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  </ErrorBoundary>
)

export default App
