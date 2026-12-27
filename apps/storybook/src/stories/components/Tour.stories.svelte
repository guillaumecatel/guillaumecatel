<script
  lang="ts"
  module
>
  import { defineMeta } from '@storybook/svelte-vite'
  import { expect, waitFor, within } from 'storybook/test'
  import type { ComponentProps } from 'svelte'

  import * as Tour from '@guillaumecatel/svelte/components/tour'

  import TourExample from '../../helpers/TourExample.svelte'
  import { m } from '../../translations/messages.js'

  type Args = ComponentProps<typeof Tour.Root>

  const { Story } = defineMeta({
    title: 'Components/Tour',
    component: Tour.Root,
    parameters: {
      docs: {
        description: {
          component: 'A guided tour that helps users understand the interface.',
        },
      },
    },
    render: template,
    tags: ['autodocs'],
  })
</script>
{#snippet template(_args: Args)}
  <TourExample />
{/snippet}

<Story
  name="Default"
  play={async ({ canvas, canvasElement, userEvent }) => {
    // The content is rendered in a portal, outside the story canvas.
    const body = within(canvasElement.ownerDocument.body)

    await userEvent.click(canvas.getByRole('button', { name: m.tour_start() }))

    const welcome = await body.findByRole('dialog', { name: m.tour_welcome() })
    await waitFor(() => expect(welcome).toBeVisible())

    await userEvent.click(body.getByRole('button', { name: m.common_next() }))
    await expect(
      await body.findByRole('dialog', { name: m.common_search() }),
    ).toBeInTheDocument()

    // The tooltip step sits above the backdrop: its actions are clickable.
    await userEvent.click(body.getByRole('button', { name: m.tour_finish() }))
    await waitFor(() => expect(body.queryByRole('dialog')).toBeNull())
  }}
/>
