import type { Meta, StoryObj } from '@storybook/react-vite'

import { MemoryRouter } from 'react-router'

import PythagoreanPage from './PythagoreanPage'

const meta: Meta<typeof PythagoreanPage> = {
  component: PythagoreanPage,
  decorators: [
    (Story) => (
      <MemoryRouter>
        <Story />
      </MemoryRouter>
    ),
  ],
  args: {
    person: { birthday: '1976-10-25', firstNames: 'María', fatherLastNames: 'Tamez', motherLastNames: 'Ramírez' },
    hrefFor: (section) => `/${section}`,
    onSectionChange: () => {},
  },
}

export default meta

type Story = StoryObj<typeof PythagoreanPage>

export const Profile: Story = {}
export const Pinnacle: Story = { args: { section: 'pinaculo' } }
export const LifeStages: Story = { args: { section: 'etapas' } }
export const Destiny: Story = { args: { section: 'destino' } }
