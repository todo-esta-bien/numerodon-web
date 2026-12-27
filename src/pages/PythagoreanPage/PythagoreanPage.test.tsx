import { cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react'

import { PythagoreanPinnacle, PythagoreanProfile } from '@todo-esta-bien/numerodon'

import App from 'src/App'
import { PINNACLE_ATTRIBUTES, PROFILE_ATTRIBUTES } from 'src/content/pythagorean'

const CLIENT = 'birthday=1976-10-25&firstNames=Mar%25C3%25ADa&fatherLastNames=Tamez&motherLastNames=Ram%25C3%25ADrez'
const DATE = { day: 25, month: 10, year: 1976 }

const open = async (section = '') => {
  window.history.replaceState({}, '', `/pitagorica${section}?${CLIENT}`)
  render(<App />)
  await screen.findByRole('navigation', { name: /Partes/ })
}

const numberButton = (text: string) => screen.getAllByRole('button').find((button) => button.textContent === text)

const setScreen = (isWide: boolean) => vi.stubGlobal('matchMedia', () => ({ matches: isWide }))

describe('PythagoreanPage', () => {
  beforeEach(() => {
    setScreen(true)
    // jsdom doesn't draw dialogs
    HTMLDialogElement.prototype.showModal = vi.fn()
  })
  afterEach(() => {
    cleanup()
    vi.unstubAllGlobals()
  })

  it('shows every profile number from the library', async () => {
    await open()
    const profile = new PythagoreanProfile({
      ...DATE,
      names: 'María',
      fatherLastNames: 'Tamez',
      motherLastNames: 'Ramírez',
    })

    for (const { key, name } of PROFILE_ATTRIBUTES) {
      expect(numberButton(`${profile[key]}${name}`)).toBeInTheDocument()
    }
  })

  it('shows every pinnacle number from the library', async () => {
    await open('/pinaculo')
    const pinnacle = new PythagoreanPinnacle(DATE)

    for (const { key, name, letter } of PINNACLE_ATTRIBUTES) {
      const value = [pinnacle[key]].flat().join(', ') || 'Ninguna'
      expect(numberButton(`${value}${name} (${letter})`)).toBeInTheDocument()
    }
  })

  it('reads the picked number next to the list on wide screens', async () => {
    await open()
    fireEvent.click(screen.getByRole('button', { name: /Fuerza$/ }))
    expect(within(screen.getByRole('complementary')).getByRole('heading', { name: 'Fuerza' })).toBeInTheDocument()
    expect(HTMLDialogElement.prototype.showModal).not.toHaveBeenCalled()
  })

  it('brings the reading up from the bottom on small screens', async () => {
    setScreen(false)
    await open()
    fireEvent.click(screen.getByRole('button', { name: /Fuerza$/ }))
    expect(HTMLDialogElement.prototype.showModal).toHaveBeenCalledOnce()
  })

  it('keeps the person when moving between sections', async () => {
    await open()
    fireEvent.click(screen.getByRole('link', { name: /Destino/ }))
    expect(window.location.pathname).toBe('/pitagorica/destino')
    expect(window.location.search).toBe(`?${CLIENT}`)
  })

  it('keeps the edited person in the address when going back', async () => {
    await open()
    fireEvent.click(screen.getByRole('link', { name: /Destino/ }))
    fireEvent.change(document.querySelector('input[name=firstNames]'), { target: { value: 'Ana' } })
    window.history.back()
    await waitFor(() => expect(window.location.pathname).toBe('/pitagorica'))
    await waitFor(() => expect(window.location.search).toContain('firstNames=Ana'))
  })

  it('changes the year that is read in Destino', async () => {
    await open('/destino')
    fireEvent.click(screen.getByRole('button', { name: '0 a 22' }))
    fireEvent.click(screen.getByRole('button', { name: /^1980, 4 años/ }))
    expect(screen.getByRole('heading', { name: '1980' })).toBeInTheDocument()
  })

  it('asks for the name and the birthday before anything else', async () => {
    window.history.replaceState({}, '', '/pitagorica/destino')
    render(<App />)
    const fill = (label: string, value: string) => fireEvent.change(screen.getByLabelText(label), { target: { value } })

    expect(screen.queryByRole('navigation')).not.toBeInTheDocument()
    fill('Nombre(s)', 'María ')
    fill('Apellidos paternos', 'Tamez')
    fill('Apellidos maternos', 'Ramírez')
    fill('Fecha de nacimiento', '1976-10-25')
    fireEvent.click(screen.getByRole('button', { name: 'Ver sus números' }))

    expect(await screen.findByRole('button', { name: 'María Tamez Ramírez' })).toBeInTheDocument()
    expect(window.location.pathname).toBe('/pitagorica/destino')
    expect(new URLSearchParams(window.location.search).get('birthday')).toBe('1976-10-25')
  })

  it('asks only for what a link is missing', () => {
    window.history.replaceState({}, '', '/pitagorica?firstNames=Ana&fatherLastNames=Tamez&motherLastNames=Ruiz')
    render(<App />)
    expect(screen.getByLabelText('Nombre(s)')).toHaveValue('Ana')
    expect(screen.getByLabelText('Fecha de nacimiento')).toHaveValue('')
  })
})
