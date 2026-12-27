<script
  lang="ts"
  module
>
  import { defineMeta } from '@storybook/svelte-vite'
  import { expect } from 'storybook/test'
  import type { ComponentProps } from 'svelte'

  import * as Text from '@guillaumecatel/svelte/components/text'
  import * as Box from '@guillaumecatel/svelte/layout/box'
  import * as Grid from '@guillaumecatel/svelte/layout/grid'

  import { m } from '../../translations/messages.js'

  type Args = ComponentProps<typeof Grid.Root>

  /** Columns of a computed `grid-template-columns`. */
  const count = (element: HTMLElement) =>
    getComputedStyle(element).gridTemplateColumns.split(' ').length

  const { Story } = defineMeta({
    title: 'Layout/Grid',
    component: Grid.Root,
    parameters: {
      docs: {
        description: {
          component:
            'Grid of equal columns. With `minItemWidth`, it fits as many columns as the room allows, without breakpoints: the preferred way. `columns` sets a fixed count, one value per breakpoint if needed. The gap uses the `space.*` tokens.',
        },
      },
    },
    args: { gap: 'md', minItemWidth: '7xl' },
    argTypes: {
      minItemWidth: {
        control: 'select',
        options: ['4xl', '5xl', '6xl', '7xl'],
      },
      columns: { control: 'number', min: 1, max: 12 },
      gap: {
        control: 'select',
        options: ['none', 'xs', 'sm', 'md', 'lg', 'xl', '2xl'],
      },
    },
    render: template,
    tags: ['autodocs', 'visual'],
  })
</script>

{#snippet template(args: Args)}
  <Grid.Root
    {...args}
    data-testid="grid"
  >
    {#each Array.from(
      { length: 8 },
      (_, index) => index + 1,
    ) as number (number)}
      <Box.Root
        surface="sunken"
        padding="md"
      >
        <Text.Root>{m.common_item({ number })}</Text.Root>
      </Box.Root>
    {/each}
  </Grid.Root>
{/snippet}

<Story
  name="Default"
  tags={['wide']}
  play={async ({ canvas }) => {
    // Items of at least 12rem: several columns fit, and their number follows
    // the width of the grid.
    await expect(count(canvas.getByTestId('grid'))).toBeGreaterThan(1)
  }}
/>

<Story
  name="Responsive columns"
  tags={['wide']}
  args={{ minItemWidth: undefined, columns: { base: 1, sm: 2, lg: 4 } }}
  play={async ({ canvas }) => {
    // The test viewport is 1024px wide: the `lg` count applies.
    await expect(count(canvas.getByTestId('grid'))).toBe(4)
  }}
/>
