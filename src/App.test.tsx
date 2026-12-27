import { cleanup, render, screen } from '@testing-library/react'

import App from './App'

const open = (url: string) => {
  window.history.replaceState({}, '', url)
  return render(<App />)
}

// The app has always double-encoded names in the URL. Links saved with it must keep working.
const CLIENT = 'birthday=1976-10-25&firstNames=Mar%25C3%25ADa&fatherLastNames=Tamez&motherLastNames=Ram%25C3%25ADrez'

describe('App', () => {
  afterEach(cleanup)

  it('opens the dashboard from a saved link', async () => {
    open(`/?${CLIENT}`)
    expect(await screen.findByText('Esquema Tántrico')).toBeInTheDocument()
    expect(screen.getByText('María Tamez Ramírez')).toBeInTheDocument()
    expect(document.title).toBe('María Tamez Ramírez - 1976-10-25 | Numerodón')
    expect(window.location.search).toBe(`?${CLIENT}`)
  })

  it('opens the planner with twelve months', async () => {
    open(`/planner?${CLIENT}`)
    expect(await screen.findAllByText('Planeador Numerológico de Todo Está Bien')).toHaveLength(12)
  })

  it('shows the not found page for unknown addresses', () => {
    open('/no-existe')
    expect(screen.getByText('404 Page Not Found')).toBeInTheDocument()
  })
})
