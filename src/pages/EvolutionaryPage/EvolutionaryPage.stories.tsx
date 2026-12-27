import type { Meta, StoryObj } from '@storybook/react-vite'

import EvolutionaryPage from './EvolutionaryPage'

const meta: Meta<typeof EvolutionaryPage> = {
  component: EvolutionaryPage,
  args: {
    person: { birthday: '1976-10-25', firstNames: 'María', fatherLastNames: 'Tamez', motherLastNames: 'Ramírez' },
  },
}

export default meta

type Story = StoryObj<typeof EvolutionaryPage>

export const Primary: Story = {}
