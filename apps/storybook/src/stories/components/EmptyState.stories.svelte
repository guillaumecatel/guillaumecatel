<script
  lang="ts"
  module
>
  import FolderIcon from '@lucide/svelte/icons/folder'
  import { defineMeta } from '@storybook/svelte-vite'
  import { expect } from 'storybook/test'
  import type { ComponentProps } from 'svelte'

  import * as Button from '@guillaumecatel/svelte/components/button'
  import * as EmptyState from '@guillaumecatel/svelte/components/empty-state'

  import { m } from '../../translations/messages.js'

  type Args = ComponentProps<typeof EmptyState.Root>

  const { Story } = defineMeta({
    title: 'Components/EmptyState',
    component: EmptyState.Root,
    parameters: {
      docs: {
        description: {
          component:
            'What a list, a search or a page shows when it has nothing: a `Media` (an icon or a picture, hidden from screen readers), a `Title` that says why (`as` for its level), a `Description` that says what to do, and `Actions` to do it, one main button at most.',
        },
      },
    },
    render: template,
    tags: ['autodocs', 'visual'],
  })
</script>

{#snippet template(args: Args)}
  <EmptyState.Root {...args}>
    <EmptyState.Media><FolderIcon /></EmptyState.Media>
    <EmptyState.Title>{m.empty_state_title()}</EmptyState.Title>
    <EmptyState.Description
      >{m.empty_state_description()}</EmptyState.Description
    >
    <EmptyState.Actions>
      <Button.Root>{m.empty_state_create()}</Button.Root>
      <Button.Root
        variant="ghost"
        tone="neutral"
        >{m.empty_state_import()}</Button.Root
      >
    </EmptyState.Actions>
  </EmptyState.Root>
{/snippet}

<Story
  name="Default"
  play={async ({ canvas }) => {
    await expect(
      canvas.getByRole('heading', { level: 2, name: m.empty_state_title() }),
    ).toBeVisible()
    await expect(
      canvas.getByRole('button', { name: m.empty_state_create() }),
    ).toBeEnabled()
  }}
/>
