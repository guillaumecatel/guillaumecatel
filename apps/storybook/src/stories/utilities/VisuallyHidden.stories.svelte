<script
  lang="ts"
  module
>
  import Trash2Icon from '@lucide/svelte/icons/trash-2'
  import { defineMeta } from '@storybook/svelte-vite'
  import { expect } from 'storybook/test'

  import * as Button from '@guillaumecatel/svelte/components/button'
  import * as Text from '@guillaumecatel/svelte/components/text'
  import * as Stack from '@guillaumecatel/svelte/layout/stack'
  import * as VisuallyHidden from '@guillaumecatel/svelte/utilities/visually-hidden'

  import { m } from '../../translations/messages.js'

  const { Story } = defineMeta({
    title: 'Utilities/VisuallyHidden',
    component: VisuallyHidden.Root,
    parameters: {
      docs: {
        description: {
          component:
            'Text read by assistive technologies but not shown: names of icon buttons, captions of tables, headings that complete the outline (`as="h2"`), status messages.',
        },
      },
    },
    render: template,
    tags: ['autodocs', 'visual'],
  })
</script>

{#snippet template()}
  <Stack.Root gap="sm">
    <Text.Root tone="muted">{m.visually_hidden_hint()}</Text.Root>
    <Button.Root
      variant="outline"
      tone="danger"
      iconOnly
    >
      <Trash2Icon />
      <VisuallyHidden.Root>{m.common_delete()}</VisuallyHidden.Root>
    </Button.Root>
  </Stack.Root>
{/snippet}

<Story
  name="Default"
  play={async ({ canvas }) => {
    const name = canvas.getByText(m.common_delete())
    await expect(
      canvas.getByRole('button', { name: m.common_delete() }),
    ).toBeVisible()
    // In the accessibility tree, not on screen: a 1px clipped box.
    await expect(name.getBoundingClientRect().width).toBeLessThanOrEqual(1)
  }}
/>
