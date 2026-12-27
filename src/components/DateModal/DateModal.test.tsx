import { render } from '@testing-library/react'

import DateModal from './DateModal'

describe('DateModal', () => {
  it('renders successfully', () => {
    expect(() => {
      render(<DateModal>Contenido</DateModal>)
    }).not.toThrow()
  })
})
