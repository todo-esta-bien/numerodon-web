import { render } from '@testing-library/react'

import ConsultingYearSelector from './ConsultingYearSelector'

describe('ConsultingYearSelector', () => {
  it('renders successfully', () => {
    expect(() => {
      render(<ConsultingYearSelector consultingYear={2025} setConsultingYear={() => {}} />)
    }).not.toThrow()
  })
})
