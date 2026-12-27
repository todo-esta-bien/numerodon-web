import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'

import App from 'src/App'

const CLIENT = 'birthday=1994-12-27&firstNames=Ana&fatherLastNames=Tamez&motherLastNames=Ruiz'

describe('TantricPage', () => {
  beforeEach(() => {
    vi.stubGlobal('matchMedia', () => ({ matches: true }))
    window.history.replaceState({}, '', `/tantrica?${CLIENT}`)
    render(<App />)
  })
  afterEach(() => {
    cleanup()
    vi.unstubAllGlobals()
  })

  it('shows the five numbers of the example in the library', async () => {
    await screen.findByRole('complementary')
    const buttons = screen.getAllByRole('button').map((button) => button.textContent)

    expect(buttons).toEqual(expect.arrayContaining(['9Alma', '4Regalo Divino', '3Karma', '5Vida Pasada', '8Camino']))
  })

  it('reads the picked number', async () => {
    const reading = within(await screen.findByRole('complementary'))
    fireEvent.click(screen.getByRole('button', { name: /Camino$/ }))
    expect(reading.getByRole('heading', { name: 'Camino' })).toBeInTheDocument()
  })

  it('goes to another numerology with the same person', async () => {
    await screen.findByRole('complementary')
    fireEvent.click(screen.getByRole('link', { name: /Pitagórica/ }))
    expect(await screen.findByRole('navigation', { name: /Partes/ })).toBeInTheDocument()
    expect(window.location.pathname).toBe('/pitagorica')
    expect(window.location.search).toBe(`?${CLIENT}`)
  })
})
