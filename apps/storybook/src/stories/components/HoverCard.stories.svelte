<script
  lang="ts"
  module
>
  import { defineMeta } from '@storybook/svelte-vite'
  import { expect, fn, within } from 'storybook/test'
  import type { ComponentProps } from 'svelte'

  import * as HoverCard from '@guillaumecatel/svelte/components/hover-card'
  import * as Portal from '@guillaumecatel/svelte/utilities/portal'

  import { m } from '../../translations/messages.js'

  type Args = ComponentProps<typeof HoverCard.Root>

  const { Story } = defineMeta({
    title: 'Components/HoverCard',
    component: HoverCard.Root,
    parameters: {
      docs: {
        description: {
          component: 'A card that appears when a user hovers over an element.',
        },
      },
    },
    args: {
      onOpenChange: fn(),
    },
    render: template,
    tags: ['autodocs'],
  })
</script>
{#snippet template(args: Args)}
  <HoverCard.Root {...args}>
    <HoverCard.Trigger>@ark-ui</HoverCard.Trigger>
    <Portal.Root>
      <HoverCard.Positioner>
        <HoverCard.Content>
          <HoverCard.Arrow>
            <HoverCard.ArrowTip />
          </HoverCard.Arrow>
          {m.hover_card_content()}
        </HoverCard.Content>
      </HoverCard.Positioner>
    </Portal.Root>
  </HoverCard.Root>
{/snippet}

<Story
  name="Default"
  args={{ openDelay: 0, closeDelay: 0 }}
  play={async ({ args, canvas, canvasElement, userEvent }) => {
    // The content is rendered in a portal, outside the story canvas.
    const body = within(canvasElement.ownerDocument.body)

    await userEvent.hover(canvas.getByRole('button', { name: '@ark-ui' }))

    await expect(await body.findByText(m.hover_card_content())).toBeVisible()
    await expect(args.onOpenChange).toHaveBeenCalledWith({ open: true })
  }}
/>

<Story
  name="Delays"
  args={{ openDelay: 700, closeDelay: 300 }}
/>

<Story
  name="Open"
  args={{ defaultOpen: true }}
/>
