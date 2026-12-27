<script
  lang="ts"
  module
>
  import CheckIcon from '@lucide/svelte/icons/check'
  import ChevronDownIcon from '@lucide/svelte/icons/chevron-down'
  import XIcon from '@lucide/svelte/icons/x'
  import { defineMeta } from '@storybook/svelte-vite'
  import { expect, fn, within } from 'storybook/test'
  import type { ComponentProps } from 'svelte'

  import * as Select from '@guillaumecatel/svelte/components/select'
  import * as Portal from '@guillaumecatel/svelte/utilities/portal'

  import { m } from '../../translations/messages.js'

  type Args = ComponentProps<typeof Select.Root>

  const collection = Select.createListCollection({
    items: [
      { label: 'React', value: 'react' },
      { label: 'Solid', value: 'solid' },
      { label: 'Svelte', value: 'svelte' },
      { label: 'Vue', value: 'vue', disabled: true },
    ],
  })

  const { Story } = defineMeta({
    title: 'Components/Select',
    component: Select.Root,
    parameters: {
      docs: {
        description: {
          component: 'Displays a list of options for the user to pick from.',
        },
      },
    },
    args: {
      onValueChange: fn(),
      onOpenChange: fn(),
    },
    argTypes: {
      multiple: {
        control: { type: 'boolean' },
      },
      disabled: {
        control: { type: 'boolean' },
      },
      invalid: {
        control: { type: 'boolean' },
      },
    },
    render: template,
    tags: ['autodocs'],
  })
</script>
{#snippet options()}
  <Portal.Root>
    <Select.Positioner>
      <Select.Content>
        <Select.ItemGroup>
          <Select.ItemGroupLabel
            >{m.combobox_frameworks()}</Select.ItemGroupLabel
          >
          {#each collection.items as item (item.value)}
            <Select.Item {item}>
              <Select.ItemText>{item.label}</Select.ItemText>
              <Select.ItemIndicator aria-hidden="true"
                ><CheckIcon /></Select.ItemIndicator
              >
            </Select.Item>
          {/each}
        </Select.ItemGroup>
      </Select.Content>
    </Select.Positioner>
  </Portal.Root>
{/snippet}

{#snippet template(args: Args)}
  <Select.Root
    {...args}
    {collection}
  >
    <Select.Label>{m.combobox_framework()}</Select.Label>
    <Select.Control>
      <Select.Trigger>
        <Select.ValueText placeholder={m.select_placeholder()} />
        <Select.Indicator aria-hidden="true"
          ><ChevronDownIcon /></Select.Indicator
        >
      </Select.Trigger>
      <Select.ClearTrigger><XIcon /></Select.ClearTrigger>
    </Select.Control>
    {@render options()}
    <Select.HiddenSelect />
  </Select.Root>
{/snippet}

<Story
  name="Default"
  play={async ({ args, canvas, canvasElement, userEvent }) => {
    // The content is rendered in a portal, outside the story canvas.
    const body = within(canvasElement.ownerDocument.body)

    await userEvent.click(
      canvas.getByRole('combobox', { name: m.combobox_framework() }),
    )
    await userEvent.click(await body.findByRole('option', { name: 'Svelte' }))

    await expect(args.onValueChange).toHaveBeenCalledWith(
      expect.objectContaining({ value: ['svelte'] }),
    )
  }}
/>

<Story
  name="Multiple"
  args={{ multiple: true }}
/>

<Story
  name="Default value"
  args={{ defaultValue: ['solid'] }}
/>

<Story
  name="Disabled"
  args={{ disabled: true }}
/>

<Story
  name="Invalid"
  args={{ invalid: true }}
/>

<Story
  name="Controlled"
  play={async ({ canvas, canvasElement, userEvent }) => {
    // The content is rendered in a portal, outside the story canvas.
    const body = within(canvasElement.ownerDocument.body)

    await userEvent.click(
      canvas.getByRole('combobox', { name: m.combobox_framework() }),
    )
    await userEvent.click(await body.findByRole('option', { name: 'React' }))

    await expect(canvas.getByTestId('value')).toHaveTextContent('react')
  }}
>
  {#snippet template(args)}
    {let value = $state<string[]>([])}

    <Select.Root
      {...args}
      {collection}
      bind:value
    >
      <Select.Label>{m.combobox_framework()}</Select.Label>
      <Select.Control>
        <Select.Trigger>
          <Select.ValueText placeholder={m.select_placeholder()} />
        </Select.Trigger>
      </Select.Control>
      {@render options()}
    </Select.Root>
    <output data-testid="value">{value.join(', ')}</output>
  {/snippet}
</Story>
