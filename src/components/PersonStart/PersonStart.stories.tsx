import type { Meta, StoryObj } from '@storybook/react-vite'

import PersonStart from './PersonStart'

const meta: Meta<typeof PersonStart> = {
  component: PersonStart,
}

export default meta

type Story = StoryObj<typeof PersonStart>

export const Primary: Story = {
  args: {
    initialPerson: { birthday: '', firstNames: '', fatherLastNames: '', motherLastNames: '' },
    onStart: () => {},
  },
}
