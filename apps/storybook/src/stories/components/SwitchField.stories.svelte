<script
  lang="ts"
  module
>
  import { defineMeta } from '@storybook/svelte-vite'
  import { expect } from 'storybook/test'
  import type { ComponentProps } from 'svelte'

  import * as SwitchField from '@guillaumecatel/svelte/components/switch-field'

  import { m } from '../../translations/messages.js'

  type Args = Omit<ComponentProps<typeof SwitchField.Root>, 'label'>

  const { Story } = defineMeta({
    title: 'Components/SwitchField',
    component: SwitchField.Root,
    parameters: {
      docs: {
        description: {
          component:
            'A switch and its label, assembled from the parts of `Switch`. With `labelHidden`, the label is read and not shown: a switch at the end of a row that already names it.',
        },
      },
    },
    argTypes: {
      size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
    },
    render: template,
    tags: ['autodocs'],
  })
</script>
{#snippet template(args: Args)}
  <SwitchField.Root
    {...args}
    label={m.switch_notifications()}
  />
{/snippet}

<Story
  name="Default"
  play={async ({ canvas, userEvent }) => {
    const control = canvas.getByRole('checkbox', {
      name: m.switch_notifications(),
    })

    await userEvent.click(control)
    await expect(control).toBeChecked()
  }}
/>

<Story
  name="Label hidden"
  args={{ labelHidden: true, checked: true }}
  play={async ({ canvas }) => {
    await expect(
      canvas.getByRole('checkbox', { name: m.switch_notifications() }),
    ).toBeInTheDocument()
    await expect(canvas.queryByText(m.switch_notifications())).toBeNull()
  }}
/>

<Story
  name="Disabled"
  args={{ disabled: true, checked: true }}
/>
