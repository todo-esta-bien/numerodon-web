import { render } from '@testing-library/react'

import PythagoreanPinnacle from './PythagoreanPinnacle'

describe('PythagoreanPinnacle', () => {
  it('renders successfully', () => {
    expect(() => {
      render(<PythagoreanPinnacle birthday={new Date(1963, 2, 13)} />)
    }).not.toThrow()
  })
})
