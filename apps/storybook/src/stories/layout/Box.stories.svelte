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

  type Args = ComponentProps<typeof Box.Root>

  const SPACES = ['none', 'xs', 'sm', 'md', 'lg', 'xl', '2xl', '3xl'] as const

  const { Story } = defineMeta({
    title: 'Layout/Box',
    component: Box.Root,
    parameters: {
      docs: {
        description: {
          component:
            'Generic block: element (`as`), surface, hairline border and `space.*` padding, which takes one value per breakpoint. With `container`, its descendants adapt to its width with the `@xs:`…`@xl:` variants (`container-query.*` tokens) instead of the screen width.',
        },
      },
    },
    args: { padding: 'lg', surface: 'default', border: 'all' },
    argTypes: {
      as: {
        control: 'select',
        options: ['div', 'section', 'article', 'aside', 'header', 'footer'],
      },
      padding: { control: 'select', options: SPACES },
      paddingX: { control: 'select', options: SPACES },
      paddingY: { control: 'select', options: SPACES },
      surface: {
        control: 'select',
        options: ['none', 'canvas', 'default', 'raised', 'sunken'],
      },
      border: {
        control: 'select',
        options: ['none', 'all', 'top', 'bottom', 'start', 'end', 'x', 'y'],
      },
      container: { control: 'boolean' },
    },
    render: template,
    tags: ['autodocs', 'visual'],
  })
</script>

{#snippet template(args: Args)}
  <Box.Root
    {...args}
    data-testid="box"
  >
    <Text.Root>{m.box_content()}</Text.Root>
  </Box.Root>
{/snippet}

<Story
  name="Default"
  play={async ({ canvas }) => {
    const box = canvas.getByTestId('box')
    await expect(getComputedStyle(box).padding).toBe(spaceOf(box, 'lg'))
  }}
/>

<Story
  name="Responsive padding"
  tags={['wide']}
  args={{ padding: { base: 'sm', lg: '2xl' }, paddingX: { md: '3xl' } }}
  play={async ({ canvas }) => {
    // At 1024px: `space.2xl` on every side, `space.3xl` inline.
    const element = canvas.getByTestId('box')
    const box = getComputedStyle(element)
    await expect(box.paddingTop).toBe(spaceOf(element, '2xl'))
    await expect(box.paddingInlineStart).toBe(spaceOf(element, '3xl'))
  }}
/>

<Story name="Surfaces">
  {#snippet template(args)}
    <Stack.Root gap="sm">
      {#each [
        'canvas',
        'default',
        'raised',
        'sunken',
      ] as const as surface (surface)}
        <Box.Root
          {...args}
          {surface}
        >
          <Text.Root>{surface}</Text.Root>
        </Box.Root>
      {/each}
    </Stack.Root>
  {/snippet}
</Story>

<Story
  name="Container"
  args={{ container: true }}
  play={async ({ canvas }) => {
    // The box is narrower than `container-query.md`: the items stay stacked,
    // although the screen is wide.
    await expect(
      getComputedStyle(canvas.getByTestId('items')).flexDirection,
    ).toBe('column')
  }}
>
  {#snippet template(args)}
    <Box.Root
      {...args}
      class="max-w-layout-xs resize-x overflow-auto"
    >
      <Stack.Root gap="md">
        <Text.Root tone="muted">{m.box_container_hint()}</Text.Root>
        <!-- `@md:` reads the width of the box, not the viewport's. -->
        <div
          data-testid="items"
          class="flex flex-col gap-sm @md:flex-row"
        >
          {#each [1, 2, 3] as number (number)}
            <Box.Root
              surface="sunken"
              padding="sm"
              class="flex-1"
            >
              <Text.Root>{m.common_item({ number })}</Text.Root>
            </Box.Root>
          {/each}
        </div>
      </Stack.Root>
    </Box.Root>
  {/snippet}
</Story>
