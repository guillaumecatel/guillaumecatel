<script
  lang="ts"
  module
>
  import { defineMeta } from '@storybook/svelte-vite'
  import { expect } from 'storybook/test'
  import type { ComponentProps } from 'svelte'

  import * as Separator from '@guillaumecatel/svelte/components/separator'

  import { m } from '../../translations/messages.js'

  type Args = ComponentProps<typeof Separator.Root>

  const { Story } = defineMeta({
    title: 'Components/Separator',
    component: Separator.Root,
    parameters: {
      docs: {
        description: {
          component:
            'Themed divider. A `decorative` separator is hidden from assistive technologies.',
        },
      },
    },
    args: { orientation: 'horizontal', decorative: false },
    argTypes: {
      orientation: {
        control: 'inline-radio',
        options: ['horizontal', 'vertical'],
      },
      decorative: { control: 'boolean' },
    },
    render: template,
    tags: ['autodocs', 'visual'],
  })
</script>

{#snippet template(args: Args)}
  <div
    class="flex gap-sm text-body-md text-fg {args.orientation === 'vertical'
      ? 'h-xl items-center'
      : 'max-w-layout-sm flex-col'}"
  >
    <span>{m.separator_before()}</span>
    <Separator.Root {...args} />
    <span>{m.separator_after()}</span>
  </div>
{/snippet}

<Story
  name="Default"
  play={async ({ canvas }) => {
    await expect(canvas.getByRole('separator')).toBeInTheDocument()
  }}
/>

<Story
  name="Vertical"
  args={{ orientation: 'vertical' }}
  play={async ({ canvas }) => {
    await expect(canvas.getByRole('separator')).toHaveAttribute(
      'aria-orientation',
      'vertical',
    )
  }}
/>

<Story
  name="Decorative"
  args={{ decorative: true }}
  play={async ({ canvas }) => {
    await expect(canvas.queryByRole('separator')).toBeNull()
  }}
/>
