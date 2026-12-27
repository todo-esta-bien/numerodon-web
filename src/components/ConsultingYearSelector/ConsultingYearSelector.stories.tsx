// Pass props to your component by passing an `args` object to your story
//
// ```tsx
// export const Primary: Story = {
//  args: {
//    propName: propValue
//  }
// }
// ```
//
// See https://storybook.js.org/docs/react/writing-stories/args.

import type { Meta, StoryObj } from '@storybook/react-vite'

import ConsultingYearSelector from './ConsultingYearSelector'

const meta: Meta<typeof ConsultingYearSelector> = {
  component: ConsultingYearSelector,
}

export default meta

type Story = StoryObj<typeof ConsultingYearSelector>

export const Primary: Story = {}
