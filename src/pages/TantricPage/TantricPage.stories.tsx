import type { Meta, StoryObj } from '@storybook/react-vite'

import TantricPage from './TantricPage'

const meta: Meta<typeof TantricPage> = {
  component: TantricPage,
  args: {
    person: { birthday: '1976-10-25', firstNames: 'María', fatherLastNames: 'Tamez', motherLastNames: 'Ramírez' },
  },
}

export default meta

type Story = StoryObj<typeof TantricPage>

export const Primary: Story = {}
