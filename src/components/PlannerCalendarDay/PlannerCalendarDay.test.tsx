import { render } from '@testing-library/react'

import PlannerCalendarDay from './PlannerCalendarDay'

describe('PlannerCalendarDay', () => {
  it('renders successfully', () => {
    expect(() => {
      render(<PlannerCalendarDay universalDay={2} personalDay={2} calendarDay={2} selectedColor={'red'} />)
    }).not.toThrow()
  })

  it('keeps the calendar day black in every color theme', () => {
    const { getByText } = render(
      <PlannerCalendarDay universalDay={2} personalDay={3} calendarDay={15} selectedColor="blue" />
    )
    expect(getByText('15')).toHaveClass('text-black')
  })
})
