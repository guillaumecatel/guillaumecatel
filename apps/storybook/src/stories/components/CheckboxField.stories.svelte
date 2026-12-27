<script
  lang="ts"
  module
>
  import CheckIcon from '@lucide/svelte/icons/check'
  import { defineMeta } from '@storybook/svelte-vite'
  import { expect } from 'storybook/test'
  import type { ComponentProps } from 'svelte'

  import * as CheckboxField from '@guillaumecatel/svelte/components/checkbox-field'

  import { m } from '../../translations/messages.js'

  type Args = Omit<ComponentProps<typeof CheckboxField.Root>, 'label'>

  const { Story } = defineMeta({
    title: 'Components/CheckboxField',
    component: CheckboxField.Root,
    parameters: {
      docs: {
        description: {
          component:
            'One checkbox and its label, assembled from the parts of `Checkbox`. Its mark comes from `Icons.Provider`, or from its `indicator` snippet. Use `CheckboxGroupField` for several choices, `Checkbox` for anything else.',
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
  <CheckboxField.Root
    {...args}
    label={m.checkbox_accept_terms()}
  >
    {#snippet indicator()}
      <CheckIcon />
    {/snippet}
  </CheckboxField.Root>
{/snippet}

<Story
  name="Default"
  play={async ({ canvas, userEvent }) => {
    const checkbox = canvas.getByRole('checkbox', {
      name: m.checkbox_accept_terms(),
    })

    await expect(checkbox).not.toBeChecked()
    await userEvent.click(checkbox)
    await expect(checkbox).toBeChecked()
  }}
/>

<Story
  name="Disabled"
  args={{ disabled: true, checked: true }}
  play={async ({ canvas }) => {
    await expect(
      canvas.getByRole('checkbox', { name: m.checkbox_accept_terms() }),
    ).toBeDisabled()
  }}
/>
