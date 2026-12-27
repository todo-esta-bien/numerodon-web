import { render } from '@testing-library/react'

import HomeLayout from './HomeLayout'

describe('HomeLayout', () => {
  it('renders successfully', () => {
    expect(() => {
      render(<HomeLayout />)
    }).not.toThrow()
  })
})
