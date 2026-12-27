<script
  lang="ts"
  module
>
  import XIcon from '@lucide/svelte/icons/x'
  import { defineMeta } from '@storybook/svelte-vite'
  import { expect, fn, within } from 'storybook/test'
  import type { ComponentProps } from 'svelte'

  import * as Drawer from '@guillaumecatel/svelte/components/drawer'
  import * as Portal from '@guillaumecatel/svelte/utilities/portal'

  import { m } from '../../translations/messages.js'

  type Args = ComponentProps<typeof Drawer.Root>

  const { Story } = defineMeta({
    title: 'Components/Drawer',
    component: Drawer.Root,
    parameters: {
      docs: {
        description: {
          component:
            'A panel that slides in from the edge of the screen, typically used for navigation or forms.',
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
      size: {
        control: { type: 'select' },
        options: ['sheet', 'full'],
        description:
          '`sheet`: a panel at the edge of the swipe direction. `full`: the whole viewport, on the canvas; it clears the safe areas.',
      },
    },
    render: template,
    tags: ['autodocs'],
  })
</script>
{#snippet content()}
  <Portal.Root>
    <Drawer.Backdrop />
    <Drawer.Positioner>
      <Drawer.Content>
        <Drawer.Grabber>
          <Drawer.GrabberIndicator />
        </Drawer.Grabber>
        <Drawer.Title>{m.drawer_title()}</Drawer.Title>
        <Drawer.Description>{m.drawer_description()}</Drawer.Description>
        <Drawer.CloseTrigger aria-label={m.common_close()}
          ><XIcon /></Drawer.CloseTrigger
        >
      </Drawer.Content>
    </Drawer.Positioner>
  </Portal.Root>
{/snippet}

{#snippet template(args: Args)}
  <Drawer.Root {...args}>
    <Drawer.Trigger>{m.drawer_open()}</Drawer.Trigger>
    {@render content()}
  </Drawer.Root>
{/snippet}

<Story
  name="Default"
  play={async ({ args, canvas, canvasElement, userEvent }) => {
    // The content is rendered in a portal, outside the story canvas.
    const body = within(canvasElement.ownerDocument.body)

    await userEvent.click(canvas.getByRole('button', { name: m.drawer_open() }))

    await expect(
      await body.findByRole('dialog', { name: m.drawer_title() }),
    ).toBeVisible()
    await expect(args.onOpenChange).toHaveBeenCalledWith(
      expect.objectContaining({ open: true }),
    )
  }}
/>

<Story
  name="Full"
  args={{ size: 'full' }}
/>

<Story
  name="Swipe area"
  parameters={{
    docs: {
      description: {
        story:
          'A swipe up from the swipe area opens the drawer; a tap goes through to what it wraps (a mini player…).',
      },
    },
  }}
>
  {#snippet template(args)}
    <Drawer.Root {...args}>
      <Drawer.SwipeArea>
        <p>{m.drawer_swipe_up()}</p>
      </Drawer.SwipeArea>
      {@render content()}
    </Drawer.Root>
  {/snippet}
</Story>

<Story
  name="Snap points"
  args={{ snapPoints: [0.25, 0.5, 1], defaultSnapPoint: 0.5 }}
/>

<Story
  name="Controlled"
  play={async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: m.drawer_open() }))

    await expect(canvas.getByTestId('open')).toHaveTextContent('true')
  }}
>
  {#snippet template(args)}
    {let open = $state(false)}

    <Drawer.Root
      {...args}
      bind:open
    >
      <Drawer.Trigger>{m.drawer_open()}</Drawer.Trigger>
      {@render content()}
    </Drawer.Root>
    <output data-testid="open">{String(open)}</output>
  {/snippet}
</Story>
