import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'

import App from 'src/App'
import EvolutiveProfile from 'src/components/EvolutiveProfile/EvolutiveProfile'

import EvolutionaryPage from './EvolutionaryPage'

const PEOPLE = [
  { birthday: '1994-12-27', firstNames: 'Rodrigo', fatherLastNames: 'Medina', motherLastNames: 'Neri' },
  { birthday: '1976-10-25', firstNames: 'María José', fatherLastNames: 'Núñez', motherLastNames: 'Ramírez' },
  { birthday: '2026-12-27', firstNames: 'Ana', fatherLastNames: 'Tamez', motherLastNames: 'Ruiz' },
]

const texts = (container: Element, selector: string) =>
  [...container.querySelectorAll(selector)].map(({ textContent }) => textContent)

describe('EvolutionaryPage', () => {
  beforeEach(() => vi.useFakeTimers({ toFake: ['Date'], now: new Date('2026-12-27T12:00:00Z') }))
  afterEach(() => {
    cleanup()
    vi.useRealTimers()
  })

  it.each(PEOPLE)('shows the same numbers as the dashboard for $firstNames', (person) => {
    const { container: old } = render(<EvolutiveProfile {...person} birthday={new Date(person.birthday)} />)
    const { container: page } = render(<EvolutionaryPage person={person} />)

    const inhabitants = texts(page, 'ol li > span:nth-child(2)').map((text) => String(parseInt(text)))
    expect(inhabitants).toEqual(texts(old, 'thead tr:first-child th').slice(3))

    // Each row of the old table is: nothing, inhabitants, personal year, and a year for each cycle
    const oldRows = [...old.querySelectorAll('tbody tr')]
    expect(texts(page, 'tbody th')).toEqual(oldRows.map((row) => row.children[2].textContent))
    const cells = (rows: Element[], selector: string) => rows.map((row) => texts(row, `${selector} span`).sort())
    expect(cells([...page.querySelectorAll('tbody tr')], 'td')).toEqual(cells(oldRows, 'td.border'))

    // The reading takes the inhabitants of the personal year from the same row
    oldRows.forEach((row, index) => {
      fireEvent.click(page.querySelectorAll('tbody tr')[index].querySelector('button'))
      expect(parseInt(page.querySelector('aside section p').textContent)).toBe(Number(row.children[1].textContent))
    })
  })

  it('opens on the current year and reads the picked one', async () => {
    window.history.replaceState(
      {},
      '',
      '/evolutiva?birthday=1994-12-27&firstNames=Ana&fatherLastNames=Tamez&motherLastNames=Ruiz'
    )
    render(<App />)
    const reading = within(await screen.findByRole('complementary', { name: 'Lectura del año' }))
    expect(reading.getByRole('heading', { name: '2026' })).toBeInTheDocument()

    fireEvent.click(within(screen.getByRole('table')).getByRole('button', { name: /^1997, 3 años/ }))
    expect(reading.getByRole('heading', { name: '1997' })).toBeInTheDocument()
    expect(reading.getByText('11')).toBeInTheDocument()
  })

  it('keeps the picked year inside the table when cycles are removed', () => {
    render(<EvolutionaryPage person={PEOPLE[0]} />)
    const remove = screen.getByRole('button', { name: 'Quitar ciclo' })
    for (let clicks = 0; clicks < 8; clicks++) fireEvent.click(remove)
    expect(remove).toBeDisabled()
    expect(screen.getByRole('heading', { name: '2002' })).toBeInTheDocument()
  })

  it('has enough cycles for people over 80', () => {
    render(<EvolutionaryPage person={{ ...PEOPLE[0], birthday: '1935-03-01' }} />)
    expect(screen.getByRole('heading', { name: '2026' })).toBeInTheDocument()
    expect(screen.getAllByRole('columnheader', { name: /^Ciclo/ })).toHaveLength(11)
  })
})
