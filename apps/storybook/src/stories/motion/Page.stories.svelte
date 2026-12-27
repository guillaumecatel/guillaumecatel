<script
  lang="ts"
  module
>
  import { defineMeta } from '@storybook/svelte-vite'
  import { expect, waitFor } from 'storybook/test'
  import { tick } from 'svelte'

  import {
    type ChangePageOptions,
    changePage,
  } from '@guillaumecatel/motion/page'
  import * as Button from '@guillaumecatel/svelte/components/button'
  import * as Heading from '@guillaumecatel/svelte/components/heading'
  import * as Image from '@guillaumecatel/svelte/components/image'
  import * as Box from '@guillaumecatel/svelte/layout/box'
  import * as Grid from '@guillaumecatel/svelte/layout/grid'
  import * as Stack from '@guillaumecatel/svelte/layout/stack'

  import { m } from '../../translations/messages.js'

  import '@guillaumecatel/motion/page.css'

  type Args = Pick<ChangePageOptions, 'effect'>

  const ALBUMS = [1, 2, 3, 4]

  const { Story } = defineMeta({
    title: 'Motion/Page',
    parameters: {
      docs: {
        description: {
          component:
            'Page transitions, on the view transitions of the browser: a fade, a slide, and an element that goes from one page to the other. `page.css` gives them the pace of the theme, with any router that uses view transitions; `changePage` is for an application whose router does not, and `shareElement` for one that does. With reduced motion, or in a browser without view transitions, the page changes at once.',
        },
        story: { inline: false, height: '28rem' },
      },
    },
    args: { effect: 'fade' } satisfies Args as Args,
    argTypes: {
      effect: { control: 'inline-radio', options: ['fade', 'slide'] },
    },
    tags: ['autodocs'],
  })

  const coverOf = (album: number) =>
    document.querySelector<HTMLElement>(`[data-album="${album}"]`)

  /** The parts of the page a transition moves, while it runs. */
  const moving = () =>
    document
      .getAnimations()
      .map(({ effect }) => (effect as KeyframeEffect).pseudoElement ?? '')
</script>

<script lang="ts">
  let open = $state<number | null>(null)

  const go = (album: number | null, { effect }: Args) => {
    const shared = album ?? open ?? 0
    return changePage(
      async () => {
        open = album
        await tick()
      },
      {
        effect,
        direction: album === null ? 'back' : 'forward',
        from: coverOf(shared),
        to: () => coverOf(shared),
      },
    )
  }
</script>

{#snippet cover(album: number)}
  <Image.Root
    data-album={album}
    src={`/images/slide-${album}.svg`}
    alt=""
    ratio="square"
    shape="rounded"
  />
{/snippet}

{#snippet template(args: Args)}
  <Box.Root padding="md">
    {#if open === null}
      <Stack.Root gap="lg">
        <Heading.Root level={1}>{m.page_transition_title()}</Heading.Root>
        <Grid.Root
          minItemWidth="6xl"
          gap="md"
        >
          {#each ALBUMS as album (album)}
            <Stack.Root gap="xs">
              {@render cover(album)}
              <Button.Root
                variant="outline"
                onclick={() => go(album, args)}
              >
                {m.common_item({ number: album })}
              </Button.Root>
            </Stack.Root>
          {/each}
        </Grid.Root>
      </Stack.Root>
    {:else}
      <Stack.Root
        gap="lg"
        align="start"
      >
        <Button.Root
          variant="outline"
          onclick={() => go(null, args)}
          >{m.common_back()}</Button.Root
        >
        <Box.Root style="inline-size: 14rem; max-inline-size: 100%">
          {@render cover(open)}
        </Box.Root>
        <Heading.Root
          level={1}
          size="display"
          >{m.common_item({ number: open })}</Heading.Root
        >
      </Stack.Root>
    {/if}
  </Box.Root>
{/snippet}

<Story
  name="Default"
  {template}
  play={async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole('button', { name: m.common_item({ number: 3 }) }),
    )
    await userEvent.click(
      await canvas.findByRole('button', { name: m.common_back() }),
    )
    await canvas.findByRole('heading', { name: m.page_transition_title() })
  }}
/>

<Story
  name="Slide"
  args={{ effect: 'slide' }}
  {template}
  play={async ({ canvas, userEvent }) => {
    // The tests run with reduced motion: this one sets its own.
    const root = document.documentElement
    const { motion } = root.dataset
    root.dataset.motion = 'no-preference'
    try {
      await userEvent.click(
        canvas.getByRole('button', { name: m.common_item({ number: 3 }) }),
      )
      await waitFor(() =>
        expect(moving()).toContain('::view-transition-group(ds-shared)'),
      )
      await expect(root.dataset.pageTransition).toBe('slide')
      await expect(root.dataset.pageDirection).toBe('forward')

      // At the end, nothing is left on the page.
      await waitFor(() => expect(root.dataset.pageTransition).toBeUndefined())
      await expect(coverOf(3)?.style.viewTransitionName).toBe('')

      await userEvent.click(
        canvas.getByRole('button', { name: m.common_back() }),
      )
      await waitFor(() => expect(root.dataset.pageDirection).toBe('back'))
      await waitFor(() => expect(root.dataset.pageTransition).toBeUndefined())
      await canvas.findByRole('heading', { name: m.page_transition_title() })
    } finally {
      root.dataset.motion = motion
    }
  }}
/>
