<script
  lang="ts"
  module
>
  import { defineMeta } from '@storybook/svelte-vite'
  import { expect, waitFor } from 'storybook/test'

  import {
    type Sequence,
    type Step,
    sequence,
  } from '@guillaumecatel/motion/sequence'
  import * as Button from '@guillaumecatel/svelte/components/button'
  import * as Heading from '@guillaumecatel/svelte/components/heading'
  import * as Text from '@guillaumecatel/svelte/components/text'
  import * as Inline from '@guillaumecatel/svelte/layout/inline'
  import * as Stack from '@guillaumecatel/svelte/layout/stack'

  import { m } from '../../translations/messages.js'

  const STEPS: Step[] = [
    { targets: '[data-step="title"]', distance: 'xl' },
    { targets: '[data-step="text"]', overlap: 'fast' },
    { targets: '[data-step="actions"] > *', stagger: 'fast', overlap: 'fast' },
  ]

  const { Story } = defineMeta({
    title: 'Motion/Sequence',
    parameters: {
      docs: {
        description: {
          component:
            'Brings the parts of an element into view one step after the other, on one timeline. A step takes the options of `reveal`, and `overlap` to start before the end of the previous one. `sequence(element, steps)` returns the controls: `play`, `pause`, `reverse`, `seek` (from 0 to 1), `progress`, `finished` and `revert`. With reduced motion, the content is there from the start.',
        },
      },
    },
    tags: ['autodocs'],
  })

  const partsOf = (canvasElement: HTMLElement) => [
    ...canvasElement.querySelectorAll<HTMLElement>(
      '[data-step="title"], [data-step="text"], [data-step="actions"] > *',
    ),
  ]
</script>

<script lang="ts">
  let hero = $state<HTMLElement | null>(null)
  let timeline: Sequence | undefined

  $effect(() => {
    if (!hero) return
    timeline = sequence(hero, STEPS)
    return () => timeline?.revert()
  })
</script>

{#snippet content()}
  <Heading.Root
    data-step="title"
    size="display"
    >{m.sequence_title()}</Heading.Root
  >
  <Text.Root data-step="text">{m.sequence_text()}</Text.Root>
  <Inline.Root data-step="actions">
    <Button.Root>{m.common_continue()}</Button.Root>
    <Button.Root variant="outline">{m.common_later()}</Button.Root>
  </Inline.Root>
{/snippet}

<Story
  name="Default"
  play={async ({ canvas, canvasElement, userEvent }) => {
    await userEvent.click(
      canvas.getByRole('button', { name: m.common_replay() }),
    )
    await waitFor(() => {
      for (const part of partsOf(canvasElement)) {
        expect(getComputedStyle(part).opacity).toBe('1')
      }
    })
  }}
>
  {#snippet template()}
    <Stack.Root gap="xl">
      <Inline.Root>
        <Button.Root
          variant="outline"
          onclick={() => {
            timeline?.seek(0)
            timeline?.play()
          }}
          >{m.common_replay()}</Button.Root
        >
        <Button.Root
          variant="outline"
          onclick={() => timeline?.pause()}
          >{m.common_pause()}</Button.Root
        >
        <Button.Root
          variant="outline"
          onclick={() => timeline?.reverse()}
          >{m.sequence_reverse()}</Button.Root
        >
      </Inline.Root>
      <Stack.Root bind:ref={hero}>{@render content()}</Stack.Root>
    </Stack.Root>
  {/snippet}
</Story>

<!-- The tests run with reduced motion: these two set their own. -->
<Story
  name="Full motion"
  play={async ({ canvasElement }) => {
    const root = canvasElement.querySelector('[data-motion]') as HTMLElement
    const parts = partsOf(canvasElement)
    const opacities = () =>
      parts.map((part) => Number(getComputedStyle(part).opacity))
    const styles = () => parts.map((part) => part.getAttribute('style') ?? '')
    const untouched = styles()

    // Hidden until it plays, the last steps too.
    const motion = sequence(root, STEPS, { autoplay: false })
    await expect(opacities()).toEqual([0, 0, 0, 0])

    // At half way, the title is there and the last button is not.
    motion.seek(0.5)
    await expect(motion.progress).toBeCloseTo(0.5)
    await expect(opacities()[0]).toBe(1)
    await expect(opacities()[3]).toBe(0)

    // A pause does not end the run.
    let finished = false
    const run = motion.finished.then(() => {
      finished = true
    })
    motion.play()
    motion.pause()
    motion.play()
    await Promise.resolve()
    await expect(finished).toBe(false)
    await run
    await expect(opacities()).toEqual([1, 1, 1, 1])
    await expect(styles()).toEqual(untouched)

    // Already at the end: nothing to wait for.
    motion.play()
    await motion.finished
    await expect(styles()).toEqual(untouched)

    // Back to the start, then forward again.
    motion.reverse()
    await motion.finished
    await expect(opacities()).toEqual([0, 0, 0, 0])
    await expect(motion.progress).toBe(0)

    // The positions are the same in both directions.
    motion.seek(0.5)
    await expect(motion.progress).toBeCloseTo(0.5)
    await expect(opacities()[0]).toBe(1)
    await expect(opacities()[3]).toBe(0)

    motion.play()
    await motion.finished
    await expect(opacities()).toEqual([1, 1, 1, 1])

    // Reverted on its way, it gives the content back at once.
    motion.seek(0.3)
    await expect(opacities()[3]).toBe(0)
    motion.revert()
    await expect(opacities()).toEqual([1, 1, 1, 1])
    await expect(styles()).toEqual(untouched)
  }}
>
  {#snippet template()}
    <Stack.Root data-motion="no-preference">{@render content()}</Stack.Root>
  {/snippet}
</Story>

<Story
  name="Reduced motion"
  play={async ({ canvasElement }) => {
    const root = canvasElement.querySelector('[data-motion]') as HTMLElement
    const motion = sequence(root, STEPS, { autoplay: false })
    await expect(motion.progress).toBe(1)
    motion.seek(0)
    motion.reverse()
    await motion.finished
    for (const part of partsOf(canvasElement)) {
      await expect(getComputedStyle(part).opacity).toBe('1')
    }
  }}
>
  {#snippet template()}
    <Stack.Root data-motion="reduced">{@render content()}</Stack.Root>
  {/snippet}
</Story>
