<script
  lang="ts"
  module
>
  import { defineMeta } from '@storybook/svelte-vite'
  import { expect, waitFor, within } from 'storybook/test'
  import type { ComponentProps } from 'svelte'

  import * as Portal from '@guillaumecatel/svelte/utilities/portal'

  import { m } from '../../translations/messages.js'

  type Args = Omit<ComponentProps<typeof Portal.Root>, 'children'>

  const { Story } = defineMeta({
    title: 'Utilities/Portal',
    component: Portal.Root,
    parameters: {
      docs: {
        description: {
          component:
            'Renders its content in another part of the DOM, outside the overflow and stacking context of its parent.',
        },
      },
    },
    args: {
      disabled: false,
    },
    render: template,
    tags: ['autodocs'],
  })
</script>

{#snippet template(args: Args)}
  <Portal.Root {...args}>{m.portal_content()}</Portal.Root>
{/snippet}

<Story
  name="Default"
  play={async ({ canvas, canvasElement }) => {
    const body = within(canvasElement.ownerDocument.body)

    // The content is mounted in document.body, outside the story canvas.
    await waitFor(() =>
      expect(body.getByText(m.portal_content())).toBeVisible(),
    )
    await expect(canvas.queryByText(m.portal_content())).not.toBeInTheDocument()
  }}
/>

<Story
  name="Disabled"
  args={{ disabled: true }}
  play={async ({ canvas }) => {
    // When disabled, the content is rendered in place.
    await expect(canvas.getByText(m.portal_content())).toBeVisible()
  }}
/>
