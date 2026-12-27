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

  it('shows each letter count under its own name', () => {
    const { container } = render(
      <DestinyTable
        birthday={new Date('1976-10-25')}
        firstNames="Ana Luz"
        fatherLastNames="De la Peña"
        motherLastNames="Sol"
      />
    )
    const cells = (selector: string) => [...container.querySelectorAll(selector)].map((cell) => cell.textContent)

    expect(cells('table:first-of-type thead tr:last-child td').slice(0, 3)).toEqual(['Ana Luz', 'De la Peña', 'Sol'])
    expect(cells('table:first-of-type tbody tr td').slice(0, 4)).toEqual(['6', '8', '3', '17'])
  })
})
