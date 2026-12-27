import { render } from '@testing-library/react'

import LifeStagesTable from './LifeStagesTable'

describe('LifeStagesTable', () => {
  it('renders successfully', () => {
    expect(() => {
      render(<LifeStagesTable birthday={new Date(1994, 12, 27)} />)
    }).not.toThrow()
  })
})
