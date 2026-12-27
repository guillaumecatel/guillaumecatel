<script
  lang="ts"
  module
>
  import { defineMeta } from '@storybook/svelte-vite'
  import { expect } from 'storybook/test'
  import type { ComponentProps } from 'svelte'

  import * as Heading from '@guillaumecatel/svelte/components/heading'

  import { m } from '../../translations/messages.js'

  type Args = ComponentProps<typeof Heading.Root>

  const LEVELS = [1, 2, 3, 4, 5, 6] as const
  const SIZES = [
    'display-xl',
    'display-lg',
    'display',
    '2xl',
    'xl',
    'lg',
    'md',
    'sm',
    'xs',
  ] as const

  const { Story } = defineMeta({
    title: 'Components/Heading',
    component: Heading.Root,
    parameters: {
      docs: {
        description: {
          component:
            "Decouples the document level (`level`) from the visual size (`size`). Without `size`, the level picks its size. The size can change with the screen, mobile first, at the `breakpoint.*` tokens: `size={{ base: 'lg', md: 'display' }}`.",
        },
      },
    },
    args: { level: 2 },
    argTypes: {
      level: { control: 'inline-radio', options: LEVELS },
      size: { control: 'select', options: SIZES },
    },
    render: template,
    tags: ['autodocs', 'visual'],
  })
</script>

{#snippet template(args: Args)}
  <Heading.Root {...args}>{m.heading_default()}</Heading.Root>
{/snippet}

<Story
  name="Default"
  play={async ({ canvas }) => {
    await expect(canvas.getByRole('heading', { level: 2 })).toHaveTextContent(
      m.heading_default(),
    )
  }}
/>

<Story
  name="Levels"
  play={async ({ canvas }) => {
    await expect(canvas.getAllByRole('heading')).toHaveLength(6)
  }}
>
  {#snippet template(args)}
    <div class="flex flex-col gap-sm">
      {#each LEVELS as level (level)}
        <Heading.Root
          {...args}
          {level}
          >{m.heading_level({ level })}</Heading.Root
        >
      {/each}
    </div>
  {/snippet}
</Story>

<Story
  name="Size independent from level"
  play={async ({ canvas }) => {
    await expect(canvas.getByRole('heading', { level: 1 })).toHaveTextContent(
      m.heading_level_size(),
    )
  }}
>
  {#snippet template(args)}
    <Heading.Root
      {...args}
      level={1}
      size="sm"
      >{m.heading_level_size()}</Heading.Root
    >
  {/snippet}
</Story>

<Story
  name="Responsive size"
  play={async ({ canvas }) => {
    // The test viewport is 1024px wide: the `lg` size applies.
    await expect(canvas.getByRole('heading', { level: 1 })).toHaveClass(
      'lg:text-display-lg',
    )
  }}
>
  {#snippet template(args)}
    <Heading.Root
      {...args}
      level={1}
      size={{ base: 'lg', md: 'display', lg: 'display-lg' }}
      >{m.heading_responsive()}</Heading.Root
    >
  {/snippet}
</Story>
