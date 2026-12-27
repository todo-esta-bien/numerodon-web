import { render } from '@testing-library/react'

import TantricProfile from './TantricProfile'

describe('TantricProfile', () => {
  it('renders successfully', () => {
    expect(() => {
      render(<TantricProfile birthday={new Date(1994, 12, 27)} />)
    }).not.toThrow()
  })
})
