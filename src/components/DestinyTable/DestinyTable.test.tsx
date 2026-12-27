import { render } from '@testing-library/react'

import DestinyTable from './DestinyTable'

describe('DestinyTable', () => {
  it('renders successfully', () => {
    expect(() => {
      render(
        <DestinyTable
          birthday={new Date(1976, 9, 25)}
          firstNames="María"
          fatherLastNames="Tamez"
          motherLastNames="Ramirez"
        />
      )
    }).not.toThrow()
  })
})
