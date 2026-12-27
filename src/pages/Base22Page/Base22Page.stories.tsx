import type { Meta, StoryObj } from '@storybook/react-vite'

import { MemoryRouter } from 'react-router'

import Base22Page from './Base22Page'

const meta: Meta<typeof Base22Page> = {
  component: Base22Page,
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

type Story = StoryObj<typeof Base22Page>

export const DiagramSection: Story = {}
export const DiamondSection: Story = { args: { section: 'diamante' } }
