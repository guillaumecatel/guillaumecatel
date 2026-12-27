<script
  lang="ts"
  module
>
  import ChevronDownIcon from '@lucide/svelte/icons/chevron-down'
  import { defineMeta } from '@storybook/svelte-vite'
  import { expect, fn } from 'storybook/test'
  import type { ComponentProps } from 'svelte'

  import * as Accordion from '@guillaumecatel/svelte/components/accordion'

  import { m } from '../../translations/messages.js'

  type Args = ComponentProps<typeof Accordion.Root>

  const items = [
    {
      value: 'returns',
      title: m.accordion_returns_title,
      content: m.accordion_returns_content,
    },
    {
      value: 'shipping',
      title: m.accordion_shipping_title,
      content: m.accordion_shipping_content,
    },
    {
      value: 'support',
      title: m.accordion_support_title,
      content: m.accordion_support_content,
    },
  ]

  const { Story } = defineMeta({
    title: 'Components/Accordion',
    component: Accordion.Root,
    parameters: {
      docs: {
        description: {
          component:
            'A collapsible component for displaying content in a vertical stack.',
        },
      },
    },
    args: {
      onFocusChange: fn(),
      onValueChange: fn(),
    },
    argTypes: {
      orientation: {
        control: { type: 'radio' },
        options: ['vertical', 'horizontal'],
      },
      collapsible: {
        control: { type: 'boolean' },
      },
      multiple: {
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

{#snippet itemsList()}
  {#each items as item (item.value)}
    <Accordion.Item value={item.value}>
      <Accordion.ItemTrigger>
        <span>{item.title()}</span>
        <Accordion.ItemIndicator><ChevronDownIcon /></Accordion.ItemIndicator>
      </Accordion.ItemTrigger>
      <Accordion.ItemContent>{item.content()}</Accordion.ItemContent>
    </Accordion.Item>
  {/each}
{/snippet}

{#snippet template(args: Args)}
  <Accordion.Root {...args}>{@render itemsList()}</Accordion.Root>
{/snippet}

<Story
  name="Default"
  play={async ({ args, canvas, userEvent }) => {
    // The indicator is hidden from assistive technologies, so the trigger
    // name is the title alone.
    const trigger = canvas.getByRole('button', {
      name: m.accordion_returns_title(),
    })

    await userEvent.click(trigger)

    await expect(trigger).toHaveAttribute('aria-expanded', 'true')
    await expect(args.onValueChange).toHaveBeenCalledWith({
      value: ['returns'],
    })
    // The indicator must be phrasing content inside the trigger <button>.
    await expect(
      trigger.querySelector('[data-part="item-indicator"]')?.tagName,
    ).toBe('SPAN')
  }}
/>

<Story
  name="Default value"
  args={{ defaultValue: ['shipping'] }}
/>

<Story
  name="Collapsible"
  args={{ collapsible: true }}
/>

<Story
  name="Multiple"
  args={{ multiple: true }}
/>

<Story
  name="Horizontal"
  args={{ orientation: 'horizontal' }}
/>

<Story
  name="Disabled"
  args={{ disabled: true }}
/>

<Story
  name="Controlled"
  args={{ multiple: true }}
  play={async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole('button', { name: m.accordion_shipping_title() }),
    )

    await expect(canvas.getByTestId('value')).toHaveTextContent(
      'returns, shipping',
    )
  }}
>
  {#snippet template(args)}
    {let value = $state(['returns'])}

    <Accordion.Root
      {...args}
      bind:value
    >
      {@render itemsList()}
    </Accordion.Root>
    <output data-testid="value">{value.join(', ')}</output>
  {/snippet}
</Story>
