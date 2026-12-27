<script
  lang="ts"
  module
>
  import { defineMeta } from '@storybook/svelte-vite'
  import { expect } from 'storybook/test'
  import type { ComponentProps } from 'svelte'

  import * as Badge from '@guillaumecatel/svelte/components/badge'
  import * as Inline from '@guillaumecatel/svelte/layout/inline'

  import { m } from '../../translations/messages.js'

  type Args = ComponentProps<typeof Inline.Root>

  const { Story } = defineMeta({
    title: 'Layout/Inline',
    component: Inline.Root,
    parameters: {
      docs: {
        description: {
          component:
            'Lines up its children in a row, centered, and wraps them to new lines when they run out of room: groups of actions, tags, metadata. Takes the props of `Stack`.',
        },
      },
    },
    args: { gap: 'sm' },
    argTypes: {
      gap: {
        control: 'select',
        options: ['none', '3xs', '2xs', 'xs', 'sm', 'md', 'lg', 'xl'],
      },
      justify: {
        control: 'select',
        options: ['start', 'center', 'end', 'between'],
      },
      wrap: { control: 'boolean' },
    },
    render: template,
    tags: ['autodocs', 'visual'],
  })
</script>

{#snippet template(args: Args)}
  <Inline.Root
    {...args}
    data-testid="inline"
    class="max-w-layout-sm"
  >
    {#each Array.from(
      { length: 12 },
      (_, index) => index + 1,
    ) as number (number)}
      <Badge.Root variant="outline">{m.common_item({ number })}</Badge.Root>
    {/each}
  </Inline.Root>
{/snippet}

<Story
  name="Default"
  play={async ({ canvas }) => {
    const inline = getComputedStyle(canvas.getByTestId('inline'))
    await expect(inline.flexDirection).toBe('row')
    await expect(inline.flexWrap).toBe('wrap')
    await expect(inline.alignItems).toBe('center')
  }}
/>

<Story
  name="Without wrapping"
  args={{ wrap: false }}
/>
