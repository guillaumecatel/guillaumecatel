<script
  lang="ts"
  module
>
  import { defineMeta } from '@storybook/svelte-vite'
  import { expect, waitFor } from 'storybook/test'
  import type { ComponentProps } from 'svelte'

  import * as Skeleton from '@guillaumecatel/svelte/components/skeleton'
  import * as Text from '@guillaumecatel/svelte/components/text'
  import * as Box from '@guillaumecatel/svelte/layout/box'
  import * as Stack from '@guillaumecatel/svelte/layout/stack'
  import * as Headroom from '@guillaumecatel/svelte/utilities/headroom'

  import { m } from '../../translations/messages.js'

  type Args = ComponentProps<typeof Headroom.Root>

  const PARAGRAPHS = Array.from({ length: 12 }, (_, index) => index)

  const { Story } = defineMeta({
    title: 'Utilities/Headroom',
    component: Headroom.Root,
    parameters: {
      layout: 'fullscreen',
      docs: {
        description: {
          component:
            'An app header that scrolls with the page, then comes back as soon as the page scrolls up and stays stuck to the top: sticky, with an offset that follows the scroll, as much as the page moves. It stays in view while the keyboard focus is inside or one of its popups is open (a trigger with `aria-expanded="true"`). `data-state` (`visible`, `hidden`) and `data-scrolled` style it; `visible` is bindable; `disabled` keeps it stuck to the top.',
        },
      },
    },
    args: { as: 'header', disabled: false },
    argTypes: {
      as: { control: 'inline-radio', options: ['div', 'header', 'nav'] },
      disabled: { control: 'boolean' },
    },
    render: template,
    tags: ['autodocs', 'visual'],
  })
</script>

{#snippet template(args: Args)}
  <Headroom.Root {...args}>
    <Box.Root
      surface="canvas"
      border="bottom"
      padding="md"
    >
      <Text.Root variant="label-md">{m.headroom_hint()}</Text.Root>
    </Box.Root>
  </Headroom.Root>
  <Box.Root padding="md">
    <Stack.Root gap="xl">
      {#each PARAGRAPHS as paragraph (paragraph)}
        <Skeleton.Text lines={6} />
      {/each}
    </Stack.Root>
  </Box.Root>
{/snippet}

<Story
  name="Default"
  play={async ({ canvasElement }) => {
    const header = canvasElement.querySelector(
      '[data-component="Headroom.Root"]',
    ) as HTMLElement
    const top = () => Math.round(header.getBoundingClientRect().top)
    await expect(header).toHaveAttribute('data-state', 'visible')

    // It scrolls with the page, pixel for pixel.
    window.scrollTo(0, 10)
    await waitFor(() => expect(top()).toBe(-10))

    // Past its height, it has scrolled away.
    window.scrollTo(0, 600)
    await waitFor(() => expect(header).toHaveAttribute('data-state', 'hidden'))
    await expect(header).toHaveAttribute('data-scrolled')

    // Up, even a little: it comes back as much, then sticks to the top.
    window.scrollTo(0, 590)
    await waitFor(() => expect(top()).toBe(-header.offsetHeight + 10))
    window.scrollTo(0, 300)
    await waitFor(() => expect(top()).toBe(0))
    await expect(header).toHaveAttribute('data-state', 'visible')

    window.scrollTo(0, 0)
    await waitFor(() => expect(header).not.toHaveAttribute('data-scrolled'))
  }}
/>
