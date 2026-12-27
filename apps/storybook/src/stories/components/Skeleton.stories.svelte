<script
  lang="ts"
  module
>
  import { defineMeta } from '@storybook/svelte-vite'
  import { expect } from 'storybook/test'
  import type { ComponentProps } from 'svelte'

  import * as Skeleton from '@guillaumecatel/svelte/components/skeleton'
  import * as Grid from '@guillaumecatel/svelte/layout/grid'
  import * as Stack from '@guillaumecatel/svelte/layout/stack'

  import { m } from '../../translations/messages.js'

  type Args = ComponentProps<typeof Skeleton.Root>

  const RATIOS = ['square', 'landscape', 'portrait', 'video'] as const
  const SHAPES = ['square', 'rounded', 'circle'] as const
  const CONTROL_SIZES = ['control-sm', 'control-md', 'control-lg'] as const
  const VARIANTS = [
    'heading-xl',
    'heading-md',
    'body-md',
    'label-md',
    'caption',
  ] as const
  const WIDTHS = ['full', 'lg', 'md', 'sm'] as const
  const CARDS = ['first', 'second', 'third', 'fourth'] as const

  const { Story } = defineMeta({
    title: 'Components/Skeleton',
    component: Skeleton.Root,
    parameters: {
      docs: {
        description: {
          component:
            'Placeholders of content that is loading. `Root` is a status announcing its `label`; `Block` (an image: `ratio`, `size`, `shape`, as `Image`) and `Text` (`lines` of a text style, the last one `width` wide) are hidden from assistive technologies and pulse, still with reduced motion. The parts need no context, so they also work in an Astro page, as the fallback of a server island.',
        },
      },
    },
    render: template,
    tags: ['autodocs', 'visual'],
  })
</script>

{#snippet template(args: Args)}
  <Skeleton.Root
    {...args}
    label={m.skeleton_loading_playlists()}
  >
    <Stack.Root gap="lg">
      <Skeleton.Text
        variant="heading-md"
        width="sm"
      />
      <Grid.Root
        columns={4}
        gap="lg"
      >
        {#each CARDS as card (card)}
          <Stack.Root gap="sm">
            <Skeleton.Block ratio="square" />
            <Skeleton.Text
              variant="label-md"
              width="lg"
            />
            <Skeleton.Text
              variant="body-sm"
              width="md"
            />
          </Stack.Root>
        {/each}
      </Grid.Root>
    </Stack.Root>
  </Skeleton.Root>
{/snippet}

<Story
  name="Default"
  play={async ({ canvas }) => {
    await expect(canvas.getByRole('status')).toHaveTextContent(
      m.skeleton_loading_playlists(),
    )
  }}
/>

<Story name="Blocks">
  {#snippet template(args)}
    <Skeleton.Root {...args}>
      <Stack.Root gap="lg">
        <Grid.Root
          columns={4}
          gap="lg"
        >
          {#each RATIOS as ratio (ratio)}
            <Skeleton.Block {ratio} />
          {/each}
        </Grid.Root>
        <Stack.Root
          direction="row"
          gap="lg"
        >
          {#each SHAPES as shape (shape)}
            <Skeleton.Block
              size="lg"
              {shape}
            />
          {/each}
          {#each CONTROL_SIZES as size (size)}
            <Skeleton.Block
              {size}
              shape="rounded"
            />
          {/each}
        </Stack.Root>
      </Stack.Root>
    </Skeleton.Root>
  {/snippet}
</Story>

<Story name="Text">
  {#snippet template(args)}
    <Skeleton.Root {...args}>
      <Stack.Root gap="xl">
        {#each VARIANTS as variant (variant)}
          <Skeleton.Text
            {variant}
            lines={2}
          />
        {/each}
        <Stack.Root gap="xs">
          {#each WIDTHS as width (width)}
            <Skeleton.Text {width} />
          {/each}
        </Stack.Root>
      </Stack.Root>
    </Skeleton.Root>
  {/snippet}
</Story>
