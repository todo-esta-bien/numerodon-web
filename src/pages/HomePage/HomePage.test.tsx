import { render } from '@testing-library/react'

import { LayoutContext } from 'src/layouts/HomeLayout/HomeLayout'

import HomePage from './HomePage'

const urlParams = {
  birthday: '2021-01-01',
  firstNames: 'John',
  fatherLastNames: 'Doe',
  motherLastNames: 'Smith',
}

describe('HomePage', () => {
  it('renders successfully', () => {
    expect(() => {
      render(
        <LayoutContext.Provider value={{ urlParams, setUrlParams: () => {} }}>
          <HomePage />
        </LayoutContext.Provider>
      )
    }).not.toThrow()
  })
})
