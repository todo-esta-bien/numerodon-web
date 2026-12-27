import { render } from '@testing-library/react'

import NameModal from './NameModal'

describe('NameModal', () => {
  it('renders successfully', () => {
    expect(() => {
      render(
        <NameModal firstNames="Ana" fatherLastNames="Ruiz" motherLastNames="Sol">
          Contenido
        </NameModal>
      )
    }).not.toThrow()
  })
})
