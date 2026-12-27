import { render } from '@testing-library/react'

import EvolutiveProfile from './EvolutiveProfile'

describe('EvolutiveProfile', () => {
  it('renders successfully', () => {
    expect(() => {
      render(
        <EvolutiveProfile
          birthday={new Date(1995, 10, 7)}
          firstNames="Miley"
          fatherLastNames="Ray"
          motherLastNames="Cyrus"
        />
      )
    }).not.toThrow()
  })
})
