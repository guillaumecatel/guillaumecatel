<script
  lang="ts"
  module
>
  import CheckIcon from '@lucide/svelte/icons/check'
  import { defineMeta } from '@storybook/svelte-vite'
  import { expect, fn } from 'storybook/test'
  import type { ComponentProps } from 'svelte'

  import * as Listbox from '@guillaumecatel/svelte/components/listbox'

  import { m } from '../../translations/messages.js'

  type Args = ComponentProps<typeof Listbox.Root>

  const collection = Listbox.createListCollection({
    items: [
      { label: 'React', value: 'react' },
      { label: 'Solid', value: 'solid' },
      { label: 'Svelte', value: 'svelte' },
      { label: 'Vue', value: 'vue', disabled: true },
    ],
  })

  const { Story } = defineMeta({
    title: 'Components/Listbox',
    component: Listbox.Root,
    parameters: {
      docs: {
        description: {
          component:
            'A component for selecting a single or multiple items from a list.',
        },
      },
    },
    args: {
      onValueChange: fn(),
    },
    argTypes: {
      selectionMode: {
        control: { type: 'radio' },
        options: ['single', 'multiple', 'extended'],
      },
      orientation: {
        control: { type: 'radio' },
        options: ['vertical', 'horizontal'],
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
  <Listbox.Root
    {...args}
    {collection}
  >
    <Listbox.Label>{m.combobox_framework()}</Listbox.Label>
    <Listbox.Content>
      {#each collection.items as item (item.value)}
        <Listbox.Item {item}>
          <Listbox.ItemText>{item.label}</Listbox.ItemText>
          <Listbox.ItemIndicator aria-hidden="true"
            ><CheckIcon /></Listbox.ItemIndicator
          >
        </Listbox.Item>
      {/each}
    </Listbox.Content>
  </Listbox.Root>
{/snippet}

<Story
  name="Default"
  play={async ({ args, canvas, userEvent }) => {
    const option = canvas.getByRole('option', { name: 'Svelte' })

    await userEvent.click(option)

    await expect(option).toHaveAttribute('aria-selected', 'true')
    await expect(args.onValueChange).toHaveBeenCalledWith(
      expect.objectContaining({ value: ['svelte'] }),
    )
  }}
/>

<Story
  name="Multiple"
  args={{ selectionMode: 'multiple' }}
/>

<Story
  name="Horizontal"
  args={{ orientation: 'horizontal' }}
/>

<Story
  name="Disabled"
  args={{ disabled: true }}
/>
