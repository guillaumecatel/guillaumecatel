<script
  lang="ts"
  module
>
  import ChevronDownIcon from '@lucide/svelte/icons/chevron-down'
  import XIcon from '@lucide/svelte/icons/x'
  import { defineMeta } from '@storybook/svelte-vite'
  import { expect, fn, within } from 'storybook/test'
  import type { ComponentProps } from 'svelte'

  import * as Popover from '@guillaumecatel/svelte/components/popover'
  import * as Portal from '@guillaumecatel/svelte/utilities/portal'

  import { m } from '../../translations/messages.js'

  type Args = ComponentProps<typeof Popover.Root>

  const { Story } = defineMeta({
    title: 'Components/Popover',
    component: Popover.Root,
    parameters: {
      docs: {
        description: {
          component:
            'An overlay that displays additional information or options when triggered.',
        },
      },
    },
    args: {
      onOpenChange: fn(),
    },
    argTypes: {
      modal: {
        control: { type: 'boolean' },
      },
      closeOnEscape: {
        control: { type: 'boolean' },
      },
      closeOnInteractOutside: {
        control: { type: 'boolean' },
      },
    },
    render: template,
    tags: ['autodocs'],
  })
</script>
{#snippet content()}
  <Portal.Root>
    <Popover.Positioner>
      <Popover.Content>
        <Popover.Arrow>
          <Popover.ArrowTip />
        </Popover.Arrow>
        <Popover.Title>{m.common_share()}</Popover.Title>
        <Popover.Description>{m.popover_description()}</Popover.Description>
        <Popover.CloseTrigger aria-label={m.common_close()}
          ><XIcon /></Popover.CloseTrigger
        >
      </Popover.Content>
    </Popover.Positioner>
  </Portal.Root>
{/snippet}

{#snippet template(args: Args)}
  <Popover.Root {...args}>
    <Popover.Trigger>
      {m.common_share()}
      <Popover.Indicator aria-hidden="true"
        ><ChevronDownIcon /></Popover.Indicator
      >
    </Popover.Trigger>
    {@render content()}
  </Popover.Root>
{/snippet}

<Story
  name="Default"
  play={async ({ args, canvas, canvasElement, userEvent }) => {
    // The content is rendered in a portal, outside the story canvas.
    const body = within(canvasElement.ownerDocument.body)

    const trigger = canvas.getByRole('button', { name: m.common_share() })

    await userEvent.click(trigger)

    await expect(trigger).toHaveAttribute('aria-expanded', 'true')
    await expect(
      await body.findByRole('dialog', { name: m.common_share() }),
    ).toBeVisible()
    await expect(args.onOpenChange).toHaveBeenCalledWith({ open: true })
  }}
/>

<Story
  name="Placement"
  args={{ positioning: { placement: 'right' } }}
/>

<Story
  name="Modal"
  args={{ modal: true }}
/>

<Story
  name="Controlled"
  play={async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole('button', { name: m.common_share() }),
    )

    await expect(canvas.getByTestId('open')).toHaveTextContent('true')
  }}
>
  {#snippet template(args)}
    {let open = $state(false)}

    <Popover.Root
      {...args}
      bind:open
    >
      <Popover.Trigger>{m.common_share()}</Popover.Trigger>
      {@render content()}
    </Popover.Root>
    <output data-testid="open">{String(open)}</output>
  {/snippet}
</Story>
