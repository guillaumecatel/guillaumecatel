<script
  lang="ts"
  module
>
  import { defineMeta } from '@storybook/svelte-vite'
  import { expect } from 'storybook/test'
  import type { ComponentProps } from 'svelte'

  import * as Text from '@guillaumecatel/svelte/components/text'
  import * as Box from '@guillaumecatel/svelte/layout/box'
  import * as Stack from '@guillaumecatel/svelte/layout/stack'

  import { spaceOf } from '../../helpers/play'
  import { m } from '../../translations/messages.js'

  type Args = ComponentProps<typeof Stack.Root>

  const SPACES = [
    'none',
    '3xs',
    '2xs',
    'xs',
    'sm',
    'md',
    'lg',
    'xl',
    '2xl',
    '3xl',
  ] as const

  const { Story } = defineMeta({
    title: 'Layout/Stack',
    component: Stack.Root,
    parameters: {
      docs: {
        description: {
          component:
            'Lays out its children in a column (or a row) with a `space.*` gap. `direction`, `gap`, `align` and `justify` take one value per breakpoint, mobile first: `direction={{ base: "column", md: "row" }}`.',
        },
      },
    },
    args: { direction: 'column', gap: 'md' },
    argTypes: {
      direction: { control: 'inline-radio', options: ['column', 'row'] },
      gap: { control: 'select', options: SPACES },
      align: {
        control: 'select',
        options: ['start', 'center', 'end', 'stretch', 'baseline'],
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

{#snippet items()}
  {#each [1, 2, 3] as number (number)}
    <Box.Root
      surface="sunken"
      padding="md"
    >
      <Text.Root>{m.common_item({ number })}</Text.Root>
    </Box.Root>
  {/each}
{/snippet}

{#snippet template(args: Args)}
  <Stack.Root
    {...args}
    data-testid="stack"
  >
    {@render items()}
  </Stack.Root>
{/snippet}

<Story
  name="Default"
  play={async ({ canvas }) => {
    const stack = getComputedStyle(canvas.getByTestId('stack'))
    await expect(stack.flexDirection).toBe('column')
    await expect(stack.rowGap).not.toBe('normal')
  }}
/>

<Story
  name="Responsive direction"
  tags={['wide']}
  args={{
    direction: { base: 'column', md: 'row' },
    gap: { base: 'sm', lg: 'xl' },
  }}
  play={async ({ canvas }) => {
    // The test viewport is 1024px wide: the `md` and `lg` values apply.
    const element = canvas.getByTestId('stack')
    const stack = getComputedStyle(element)
    await expect(stack.flexDirection).toBe('row')
    await expect(stack.columnGap).toBe(spaceOf(element, 'xl'))
  }}
/>

<Story
  name="Alignment"
  args={{ direction: 'row', align: 'center', justify: 'between' }}
/>
