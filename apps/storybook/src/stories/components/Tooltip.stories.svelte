<script
  lang="ts"
  module
>
  import { defineMeta } from '@storybook/svelte-vite'
  import { expect, fn, within } from 'storybook/test'
  import type { ComponentProps } from 'svelte'

  import * as Tooltip from '@guillaumecatel/svelte/components/tooltip'
  import * as Portal from '@guillaumecatel/svelte/utilities/portal'

  import { m } from '../../translations/messages.js'

  type Args = ComponentProps<typeof Tooltip.Root>

  const { Story } = defineMeta({
    title: 'Components/Tooltip',
    component: Tooltip.Root,
    parameters: {
      docs: {
        description: {
          component: 'A label that provides information on hover or focus.',
        },
      },
    },
    args: {
      onOpenChange: fn(),
    },
    argTypes: {
      interactive: {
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
  <Tooltip.Root {...args}>
    <Tooltip.Trigger>{m.common_save()}</Tooltip.Trigger>
    <Portal.Root>
      <Tooltip.Positioner>
        <Tooltip.Content>
          <Tooltip.Arrow>
            <Tooltip.ArrowTip />
          </Tooltip.Arrow>
          {m.tooltip_save()}
        </Tooltip.Content>
      </Tooltip.Positioner>
    </Portal.Root>
  </Tooltip.Root>
{/snippet}

<Story
  name="Default"
  args={{ openDelay: 0, closeDelay: 0 }}
  play={async ({ args, canvas, canvasElement, userEvent }) => {
    // The content is rendered in a portal, outside the story canvas.
    const body = within(canvasElement.ownerDocument.body)

    const trigger = canvas.getByRole('button', { name: m.common_save() })

    await userEvent.hover(trigger)

    await expect(await body.findByRole('tooltip')).toHaveTextContent(
      m.tooltip_save(),
    )
    await expect(trigger).toHaveAccessibleDescription(m.tooltip_save())
    await expect(args.onOpenChange).toHaveBeenCalledWith({ open: true })
  }}
/>

<Story
  name="Placement"
  args={{ openDelay: 0, positioning: { placement: 'right' } }}
/>

<Story
  name="Interactive"
  args={{ openDelay: 0, interactive: true }}
/>

<Story
  name="Disabled"
  args={{ disabled: true }}
/>
