import { render } from '@testing-library/react'

import PlannerCalendarDay from './PlannerCalendarDay'

describe('PlannerCalendarDay', () => {
  it('renders successfully', () => {
    expect(() => {
      render(<PlannerCalendarDay universalDay={2} personalDay={2} calendarDay={2} selectedColor={'red'} />)
    }).not.toThrow()
  })
})
