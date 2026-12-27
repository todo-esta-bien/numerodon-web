import { render } from '@testing-library/react'

import DiamondDiagram from './DiamondDiagram'

describe('DiamondDiagram', () => {
  it('renders successfully', () => {
    expect(() => {
      render(<DiamondDiagram birthday={new Date(1994, 12, 27)} />)
    }).not.toThrow()
  })
})
