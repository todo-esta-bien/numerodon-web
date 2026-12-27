import { render } from '@testing-library/react'

import ColorSelector from './ColorSelector'

describe('ColorSelector', () => {
  it('renders successfully', () => {
    expect(() => {
      render(<ColorSelector selectedColor={'red'} setSelectedColor={(e) => null} />)
    }).not.toThrow()
  })
})
