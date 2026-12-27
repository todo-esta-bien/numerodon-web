import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'

import { DiamondProfile } from '@todo-esta-bien/numerodon'

import App from 'src/App'
import Base22Diagram from 'src/components/Base22Diagram/Base22Diagram'
import DiamondDiagram from 'src/components/DiamondDiagram/DiamondDiagram'
import { toDiagramItems, toDiamondItems } from 'src/content/base22'

const CLIENT = 'firstNames=Ana&fatherLastNames=Tamez&motherLastNames=Ruiz'

const BIRTHDAYS = ['1994-12-27', '2026-12-27', '1976-10-25', '1960-02-24', '1999-11-22', '2000-01-01', '1985-08-30']

const texts = (container: HTMLElement, selector: string) =>
  [...container.querySelectorAll(selector)].map((text) => text.textContent.trim()).sort()

describe('Base22Page', () => {
  beforeEach(() => vi.stubGlobal('matchMedia', () => ({ matches: true })))
  afterEach(() => {
    cleanup()
    vi.unstubAllGlobals()
  })

  it.each(BIRTHDAYS)('shows the same numbers as the dashboard for %s', (day) => {
    const birthday = new Date(day)
    const profile = new DiamondProfile({
      day: birthday.getUTCDate(),
      month: birthday.getUTCMonth() + 1,
      year: birthday.getUTCFullYear(),
    })
    const diagram = toDiagramItems(profile)

    const { container: oldDiagram } = render(<Base22Diagram birthday={birthday} />)
    expect(diagram.flatMap(({ display, sides }) => [display, ...sides]).sort()).toEqual(texts(oldDiagram, 'text.st13'))

    const { container: oldDiamond } = render(<DiamondDiagram birthday={birthday} />)
    expect(
      toDiamondItems(profile)
        .map(({ display }) => display)
        .sort()
    ).toEqual(texts(oldDiamond, 'text.st5'))
  })

  it('reads the picked number, with the ones at its sides', async () => {
    window.history.replaceState({}, '', `/base-22?birthday=1994-12-27&${CLIENT}`)
    render(<App />)
    const reading = within(await screen.findByRole('complementary'))
    fireEvent.click(screen.getAllByRole('button', { name: /9 Mensaje Madre$/ })[0])
    expect(reading.getByRole('heading', { name: 'Mensaje Madre' })).toBeInTheDocument()
    expect(reading.getByText('Izquierda 12, derecha 13')).toBeInTheDocument()
  })

  it('opens the diamond from its own address', async () => {
    window.history.replaceState({}, '', `/base-22/diamante?birthday=1994-12-27&${CLIENT}`)
    render(<App />)
    expect(await screen.findByRole('button', { name: /VP$/ })).toBeInTheDocument()
  })
})
