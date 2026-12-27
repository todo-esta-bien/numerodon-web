import { render } from '@testing-library/react'

import PlannerCalendar from './PlannerCalendar'

describe('PlannerCalendarV2', () => {
  it('renders successfully', () => {
    expect(() => {
      render(
        <PlannerCalendar
          name={'Julio Verne'}
          birthday={new Date(2022, 10, 1)}
          consultingMonth={1}
          consultingYear={2025}
          selectedColor={'red'}
        />
      )
    }).not.toThrow()
  })
})
