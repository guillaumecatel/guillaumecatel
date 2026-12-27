<script
  lang="ts"
  module
>
  import { defineMeta } from '@storybook/svelte-vite'
  import { expect, fn, within } from 'storybook/test'
  import type { ComponentProps } from 'svelte'

  import * as Combobox from '@guillaumecatel/svelte/components/combobox'

  import ComboboxExample from '../../helpers/ComboboxExample.svelte'
  import { m } from '../../translations/messages.js'

  type Args = ComponentProps<typeof Combobox.Root>

  const { Story } = defineMeta({
    title: 'Components/Combobox',
    component: Combobox.Root,
    parameters: {
      docs: {
        description: {
          component:
            'A single input field that combines the functionality of a select and input.',
        },
      },
    },
    args: {
      onValueChange: fn(),
      onInputValueChange: fn(),
      onOpenChange: fn(),
    },
    argTypes: {
      multiple: {
        control: { type: 'boolean' },
      },
      openOnClick: {
        control: { type: 'boolean' },
      },
      disabled: {
        control: { type: 'boolean' },
      },
    },
    render: template,
    tags: ['autodocs'],
  })
</script>
{#snippet template(args: Args)}
  <ComboboxExample {...args} />
{/snippet}

<Story
  name="Default"
  play={async ({ args, canvas, canvasElement, userEvent }) => {
    // The content is rendered in a portal, outside the story canvas.
    const body = within(canvasElement.ownerDocument.body)

    await userEvent.type(
      canvas.getByRole('combobox', { name: m.combobox_framework() }),
      'sv',
    )

    await expect(
      await body.findByRole('option', { name: 'Svelte' }),
    ).toBeVisible()
    await expect(body.queryByRole('option', { name: 'React' })).toBeNull()

    await userEvent.click(body.getByRole('option', { name: 'Svelte' }))
    await expect(args.onValueChange).toHaveBeenCalledWith(
      expect.objectContaining({ value: ['Svelte'] }),
    )
  }}
/>

<Story
  name="Multiple"
  args={{ multiple: true }}
/>

<Story
  name="Open on click"
  args={{ openOnClick: true }}
/>

<Story
  name="Disabled"
  args={{ disabled: true }}
/>
