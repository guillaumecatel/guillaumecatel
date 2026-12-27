<script
  lang="ts"
  module
>
  import { defineMeta } from '@storybook/svelte-vite'
  import { expect } from 'storybook/test'
  import type { ComponentProps } from 'svelte'

  import * as Badge from '@guillaumecatel/svelte/components/badge'
  import * as List from '@guillaumecatel/svelte/components/list'

  import { m } from '../../translations/messages.js'

  type Args = ComponentProps<typeof List.Root>

  const { Story } = defineMeta({
    title: 'Components/List',
    component: List.Root,
    parameters: {
      docs: {
        description: {
          component:
            'Things of one kind, one per line, with a few words at both ends: a line between them, or a tile each. `as="ol"` when the order matters. For rows with a picture and actions, use `Item`; for facts about one thing, `DataList`. The parts need no context, so they also work in an Astro page.',
        },
      },
    },
    args: { variant: 'lines', as: 'ul' },
    argTypes: {
      variant: { control: 'inline-radio', options: ['lines', 'tiles'] },
      as: { control: 'inline-radio', options: ['ul', 'ol'] },
    },
    render: invoices,
    tags: ['autodocs'],
  })
</script>

{#snippet invoices(args: Args)}
  <List.Root {...args}>
    {#each [
      { label: m.list_invoice_june(), paid: false },
      { label: m.list_invoice_may(), paid: true },
      { label: m.list_invoice_april(), paid: true },
    ] as invoice (invoice.label)}
      <List.Item>
        {invoice.label}
        <Badge.Root tone={invoice.paid ? 'success' : 'warning'}>
          {invoice.paid ? m.list_paid() : m.list_due()}
        </Badge.Root>
      </List.Item>
    {/each}
  </List.Root>
{/snippet}

<Story
  name="Default"
  play={async ({ canvas }) => {
    await expect(canvas.getByRole('list')).toBeVisible()
    await expect(canvas.getAllByRole('listitem')).toHaveLength(3)
  }}
/>

<Story
  name="Tiles"
  args={{ variant: 'tiles' }}
/>

<Story
  name="Ordered"
  args={{ as: 'ol' }}
  play={async ({ canvas }) => {
    await expect(canvas.getByRole('list').tagName).toBe('OL')
  }}
/>
