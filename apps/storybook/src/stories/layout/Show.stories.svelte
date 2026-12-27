<script
  lang="ts"
  module
>
  import { defineMeta } from '@storybook/svelte-vite'
  import { expect } from 'storybook/test'

  import * as Badge from '@guillaumecatel/svelte/components/badge'
  import * as Inline from '@guillaumecatel/svelte/layout/inline'
  import * as Show from '@guillaumecatel/svelte/layout/show'

  import { m } from '../../translations/messages.js'

  const { Story } = defineMeta({
    title: 'Layout/Show',
    component: Show.Root,
    parameters: {
      docs: {
        description: {
          component:
            'Shows its content from a breakpoint up (`above`) or below it (`below`), in CSS only: the content is rendered on the server and never flashes. The wrapper renders no box of its own (`display: contents`). Hidden content leaves the accessibility tree: prefer one component that changes its layout to two copies of the same content.',
        },
      },
    },
    render: template,
    tags: ['autodocs', 'visual'],
  })
</script>

{#snippet template()}
  <Inline.Root>
    <Show.Root above="md">
      <Badge.Root>{m.show_above()}</Badge.Root>
    </Show.Root>
    <Show.Root below="md">
      <Badge.Root>{m.show_below()}</Badge.Root>
    </Show.Root>
  </Inline.Root>
{/snippet}

<Story
  name="Default"
  tags={['wide']}
  play={async ({ canvas }) => {
    // The test viewport is 1024px wide, above `md`.
    await expect(canvas.getByText(m.show_above())).toBeVisible()
    await expect(canvas.queryByText(m.show_below())).not.toBeVisible()
  }}
/>
