import { render } from '@testing-library/react'

import DashboardCard from './DashboardCard'

describe('DashboardCard', () => {
  it('renders successfully', () => {
    expect(() => {
      render(<DashboardCard>Contenido</DashboardCard>)
    }).not.toThrow()
  })
})
