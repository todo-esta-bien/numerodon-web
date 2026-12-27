import { render } from '@testing-library/react'

import PythagoreanProfile from './PythagoreanProfile'

describe('PythagoreanProfile', () => {
  it('renders successfully', () => {
    expect(() => {
      render(
        <PythagoreanProfile
          birthday={new Date(1995, 10, 7)}
          firstNames="Miley"
          fatherLastNames="Ray"
          motherLastNames="Cyrus"
        />
      )
    }).not.toThrow()
  })
})
