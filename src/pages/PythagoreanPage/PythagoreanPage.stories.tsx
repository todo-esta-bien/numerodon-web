import type { Meta } from '@storybook/react-vite'

import { MemoryRouter, Route, Routes } from 'react-router'

import NumerologyLayout from 'src/layouts/NumerologyLayout/NumerologyLayout'

import PythagoreanPage from './PythagoreanPage'

export const generated = () => (
  <MemoryRouter initialEntries={['/pitagorica']}>
    <Routes>
      <Route element={<NumerologyLayout />}>
        <Route path="/pitagorica/:section?" element={<PythagoreanPage />} />
      </Route>
    </Routes>
  </MemoryRouter>
)

export default {
  title: 'Pages/PythagoreanPage',
  component: PythagoreanPage,
} as Meta<typeof PythagoreanPage>
