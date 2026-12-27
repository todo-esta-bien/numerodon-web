import { render } from '@testing-library/react'

import MainNavbar from './MainNavbar'

describe('MainNavbar', () => {
  it('renders successfully', () => {
    expect(() => {
      render(<MainNavbar fullName="Julio Verne" birthday={new Date(2022, 10, 1)} />)
    }).not.toThrow()
  })
})
