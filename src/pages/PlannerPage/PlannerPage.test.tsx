import { render } from '@testing-library/react'

import { LayoutContext } from 'src/layouts/HomeLayout/HomeLayout'

import PlannerPage from './PlannerPage'

const urlParams = {
  birthday: '2021-01-01',
  firstNames: 'John',
  fatherLastNames: 'Doe',
  motherLastNames: 'Smith',
}

describe('PlannerPage', () => {
  it('renders successfully', () => {
    expect(() => {
      render(
        <LayoutContext.Provider value={{ urlParams, setUrlParams: () => {} }}>
          <PlannerPage />
        </LayoutContext.Provider>
      )
    }).not.toThrow()
  })
})
