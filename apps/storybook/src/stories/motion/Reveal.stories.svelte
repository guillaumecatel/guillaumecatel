<script
  lang="ts"
  module
>
  import { defineMeta } from '@storybook/svelte-vite'
  import { expect, waitFor } from 'storybook/test'

  import { attach } from '@guillaumecatel/motion/attach'
  import { type RevealOptions, reveal } from '@guillaumecatel/motion/reveal'
  import * as Button from '@guillaumecatel/svelte/components/button'
  import * as Text from '@guillaumecatel/svelte/components/text'
  import * as Box from '@guillaumecatel/svelte/layout/box'
  import * as Stack from '@guillaumecatel/svelte/layout/stack'

  import { m } from '../../translations/messages.js'

  const DURATIONS = ['instant', 'fast', 'normal', 'slow', 'long']

  const { Story } = defineMeta({
    title: 'Motion/Reveal',
    parameters: {
      docs: {
        description: {
          component:
            'Brings an element, or the ones `targets` selects in it, into view: a fade and a short move, once, or when it scrolls into view (`autoplay: "visible"`), each element on its own with `autoplay: "each"`. Every option is the name of a token, so the pace follows the theme, and nothing moves with reduced motion (Motion menu of the toolbar). `@guillaumecatel/motion` only knows the DOM: `attach(reveal, options)` is a Svelte attachment and a React 19 `ref`; `reveal(element, options)` works anywhere.',
        },
      },
    },
    args: {
      targets: ':scope > *',
      from: 'bottom',
      distance: 'md',
      duration: 'slow',
      easing: 'decelerate',
      stagger: 'fast',
    } satisfies RevealOptions as RevealOptions,
    argTypes: {
      targets: { control: 'text' },
      from: {
        control: 'inline-radio',
        options: ['top', 'bottom', 'start', 'end', 'none'],
      },
      distance: {
        control: 'inline-radio',
        options: ['xs', 'sm', 'md', 'lg', 'xl'],
      },
      duration: { control: 'inline-radio', options: DURATIONS },
      easing: {
        control: 'select',
        options: [
          'standard',
          'decelerate',
          'accelerate',
          'emphasized',
          'overshoot',
        ],
      },
      stagger: { control: 'inline-radio', options: DURATIONS },
    },
    tags: ['autodocs'],
  })

  const itemsOf = (canvasElement: HTMLElement) => [
    ...canvasElement.querySelectorAll<HTMLElement>('[data-item]'),
  ]
</script>

<script lang="ts">
  /** A new key creates the list again, and its animation with it. */
  let run = $state(0)
</script>

{#snippet items()}
  {#each [1, 2, 3, 4] as number (number)}
    <Box.Root
      data-item
      surface="sunken"
      padding="md"
    >
      <Text.Root>{m.common_item({ number })}</Text.Root>
    </Box.Root>
  {/each}
{/snippet}

<Story
  name="Default"
  play={async ({ canvas, canvasElement, userEvent }) => {
    await userEvent.click(
      canvas.getByRole('button', { name: m.common_replay() }),
    )
    // At the end, with or without motion, the content is there and no style is
    // left on it.
    await waitFor(() => {
      for (const item of itemsOf(canvasElement)) {
        expect(item.getAttribute('style') ?? '').not.toMatch(
          /opacity|translate/,
        )
        expect(getComputedStyle(item).opacity).toBe('1')
      }
    })
  }}
>
  {#snippet template(args: RevealOptions)}
    <Stack.Root>
      <Stack.Root direction="row">
        <Button.Root
          variant="outline"
          onclick={() => {
            run += 1
          }}
        >
          {m.common_replay()}
        </Button.Root>
      </Stack.Root>
      {#key [run, JSON.stringify(args)].join()}
        <Stack.Root {@attach attach(reveal, args)}>
          {@render items()}
        </Stack.Root>
      {/key}
    </Stack.Root>
  {/snippet}
</Story>

<!-- The tests run with reduced motion: these two set their own. -->
<Story
  name="Full motion"
  play={async ({ canvasElement }) => {
    const list = canvasElement.querySelector('[data-motion]') as HTMLElement
    const opacities = () =>
      itemsOf(canvasElement).map((item) =>
        Number(getComputedStyle(item).opacity),
      )

    const [first] = itemsOf(canvasElement)
    const style = first?.getAttribute('style')

    // Hidden until it plays, then one item after the other.
    const motion = reveal(list, {
      targets: '[data-item]',
      from: 'start',
      stagger: 'slow',
      autoplay: false,
    })
    await expect(opacities()).toEqual([0, 0, 0, 0])
    const { direction, translate } = getComputedStyle(first as HTMLElement)
    await expect(Number.parseFloat(translate) < 0).toBe(direction === 'ltr')

    motion.play()
    await waitFor(() => expect(opacities()[0]).toBeGreaterThan(0))
    await expect(opacities()[3]).toBe(0)
    await motion.finished
    await expect(opacities()).toEqual([1, 1, 1, 1])
    await expect(first?.getAttribute('style')).toBe(style)

    // Reverted on its way, it gives the content back at once.
    const interrupted = reveal(list, { targets: '[data-item]' })
    await expect(opacities()[0]).toBeLessThan(1)
    interrupted.revert()
    await interrupted.finished
    await expect(opacities()).toEqual([1, 1, 1, 1])
    await expect(first?.getAttribute('style')).toBe(style)
  }}
>
  {#snippet template()}
    <Stack.Root data-motion="no-preference">{@render items()}</Stack.Root>
  {/snippet}
</Story>

<Story
  name="On scroll"
  play={async ({ canvasElement }) => {
    const root = canvasElement.querySelector('[data-motion]') as HTMLElement
    const opacities = () =>
      itemsOf(canvasElement).map((item) =>
        Number(getComputedStyle(item).opacity),
      )
    // Out of sight, it waits.
    await new Promise((resolve) => setTimeout(resolve, 100))
    await expect(opacities()).toEqual([0, 0, 0, 0])

    itemsOf(canvasElement)[0]?.scrollIntoView()
    await waitFor(() => expect(opacities()).toEqual([1, 1, 1, 1]), {
      timeout: 3000,
    })

    // Printed before it shows, it is on the paper.
    root.scrollTop = 0
    const motion = reveal(root, {
      targets: '[data-item]',
      autoplay: 'visible',
    })
    await expect(opacities()).toEqual([0, 0, 0, 0])
    window.dispatchEvent(new Event('beforeprint'))
    await motion.finished
    await expect(opacities()).toEqual([1, 1, 1, 1])
  }}
>
  {#snippet template()}
    <Box.Root
      as="section"
      data-motion="no-preference"
      border="all"
      padding="md"
      tabindex={0}
      aria-label={m.motion_scroll_hint()}
      style="block-size: 12rem; overflow: auto"
    >
      <Text.Root>{m.motion_scroll_hint()}</Text.Root>
      <div style="block-size: 20rem;"></div>
      <Stack.Root
        {@attach attach(reveal, {
          targets: '[data-item]',
          stagger: 'fast',
          autoplay: 'visible',
        })}
      >
        {@render items()}
      </Stack.Root>
    </Box.Root>
  {/snippet}
</Story>

<Story
  name="Each on scroll"
  play={async ({ canvasElement }) => {
    const area = canvasElement.querySelector('[data-motion]') as HTMLElement
    const opacities = () =>
      itemsOf(canvasElement).map((item) =>
        Number(getComputedStyle(item).opacity),
      )
    // The first ones come at once, the last one waits for the scroll.
    await waitFor(() => expect(opacities()[0]).toBe(1))
    await expect(opacities().at(-1)).toBe(0)
    area.scrollTo(0, area.scrollHeight)
    await waitFor(() => expect(opacities().at(-1)).toBe(1))
  }}
>
  {#snippet template()}
    <Box.Root
      as="section"
      data-motion="no-preference"
      border="all"
      padding="md"
      tabindex={0}
      aria-label={m.motion_scroll_hint()}
      style="block-size: 8rem; overflow: auto"
    >
      <Stack.Root
        {@attach attach(reveal, {
          targets: '[data-item]',
          stagger: 'fast',
          autoplay: 'each',
        })}
      >
        {@render items()}
      </Stack.Root>
    </Box.Root>
  {/snippet}
</Story>

<Story
  name="Reduced motion"
  play={async ({ canvasElement }) => {
    const list = canvasElement.querySelector('[data-motion]') as HTMLElement
    // Even without playing it, the content is never hidden.
    const motion = reveal(list, { targets: '[data-item]', autoplay: false })
    for (const item of itemsOf(canvasElement)) {
      await expect(getComputedStyle(item).opacity).toBe('1')
    }
    await motion.finished
  }}
>
  {#snippet template()}
    <Stack.Root data-motion="reduced">{@render items()}</Stack.Root>
  {/snippet}
</Story>
