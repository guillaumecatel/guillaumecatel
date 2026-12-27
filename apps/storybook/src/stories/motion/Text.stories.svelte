<script
  lang="ts"
  module
>
  import { defineMeta } from '@storybook/svelte-vite'
  import { expect, waitFor } from 'storybook/test'
  import { tick } from 'svelte'

  import { attach } from '@guillaumecatel/motion/attach'
  import {
    type RevealTextOptions,
    revealText,
  } from '@guillaumecatel/motion/text'
  import * as Button from '@guillaumecatel/svelte/components/button'
  import * as Heading from '@guillaumecatel/svelte/components/heading'
  import * as Text from '@guillaumecatel/svelte/components/text'
  import * as Stack from '@guillaumecatel/svelte/layout/stack'

  import { m } from '../../translations/messages.js'

  const DURATIONS = ['instant', 'fast', 'normal', 'slow', 'long']

  const { Story } = defineMeta({
    title: 'Motion/Text',
    parameters: {
      docs: {
        description: {
          component:
            'Brings a title or a short text into view, word by word or line by line (`by`). It takes the other options of `reveal`. The words are those of a copy: the nodes of the page come back at the end, so the text can still be selected, translated and updated. A text that mixes both directions (Latin and Arabic) comes in one piece, to keep the order of its words.',
        },
      },
    },
    args: {
      by: 'words',
      from: 'bottom',
      distance: 'md',
      duration: 'slow',
    } satisfies RevealTextOptions as RevealTextOptions,
    argTypes: {
      by: { control: 'inline-radio', options: ['words', 'lines'] },
      from: {
        control: 'inline-radio',
        options: ['top', 'bottom', 'start', 'end', 'none'],
      },
      distance: {
        control: 'inline-radio',
        options: ['xs', 'sm', 'md', 'lg', 'xl'],
      },
      duration: { control: 'inline-radio', options: DURATIONS },
      stagger: { control: 'inline-radio', options: DURATIONS },
    },
    tags: ['autodocs'],
  })

  const wordsIn = (element: Element) => [
    ...element.querySelectorAll<HTMLElement>('span'),
  ]
</script>

<script lang="ts">
  /** A new key creates the text again, and its animation with it. */
  let run = $state(0)
  let updated = $state(false)
</script>

<Story
  name="Default"
  play={async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole('button', { name: m.common_replay() }),
    )
    const title = canvas.getByRole('heading')
    await waitFor(() => expect(wordsIn(title)).toHaveLength(0))
    await expect(title).toHaveTextContent(m.motion_text_title())
  }}
>
  {#snippet template(args: RevealTextOptions)}
    <Stack.Root
      gap="lg"
      align="start"
    >
      <Button.Root
        variant="outline"
        onclick={() => {
          run += 1
        }}
      >
        {m.common_replay()}
      </Button.Root>
      {#key [run, JSON.stringify(args)].join()}
        <Heading.Root
          size="display"
          {@attach attach(revealText, args)}
          >{m.motion_text_title()}</Heading.Root
        >
        <Text.Root {@attach attach(revealText, { ...args, by: 'lines' })}>
          {m.motion_text_lines()}
        </Text.Root>
      {/key}
    </Stack.Root>
  {/snippet}
</Story>

<!-- The tests run with reduced motion: this one sets its own. -->
<Story
  name="Full motion"
  play={async ({ canvas, canvasElement }) => {
    const title = canvas.getByRole('heading')
    const text = canvasElement.querySelector('p') as HTMLElement
    const content = title.textContent
    const [node] = title.childNodes
    const height = text.offsetHeight

    // Word by word. Readers still get the whole title.
    const words = revealText(title, { stagger: 'slow' })
    await expect(wordsIn(title).length).toBeGreaterThan(3)
    await expect(title).toHaveAccessibleName(m.motion_text_title())
    await waitFor(() =>
      expect(
        Number(getComputedStyle(wordsIn(title)[0] as Element).opacity),
      ).toBeGreaterThan(0),
    )
    await expect(
      getComputedStyle(wordsIn(title).at(-1) as Element).opacity,
    ).toBe('0')

    // Updated on its way, it has its new text at the end: its nodes are back.
    updated = true
    await tick()
    await words.finished
    await expect(title.childNodes[0]).toBe(node)
    await expect(title.textContent).not.toBe(content)
    await expect(title).not.toHaveAttribute('style')

    // Line by line: the words of a line come together, and none changes line.
    const lines = revealText(text, { by: 'lines', stagger: 'slow' })
    await expect(text.offsetHeight).toBe(height)
    const tops = wordsIn(text).map((word) => word.offsetTop)
    const [first] = tops
    await expect(tops.filter((top) => top === first).length).toBeGreaterThan(1)
    lines.revert()
    await lines.finished
    await expect(wordsIn(text)).toHaveLength(0)

    // Hidden until it plays.
    const waiting = revealText(text, { autoplay: false })
    await expect(getComputedStyle(text).opacity).toBe('0')
    waiting.play()
    await waiting.finished
    await expect(getComputedStyle(text).opacity).toBe('1')
    await expect(wordsIn(text)).toHaveLength(0)
  }}
>
  {#snippet template()}
    <Stack.Root data-motion="no-preference">
      <Heading.Root size="display"
        >{updated ? m.common_later() : m.motion_text_title()}</Heading.Root
      >
      <Text.Root>{m.motion_text_lines()}</Text.Root>
    </Stack.Root>
  {/snippet}
</Story>

<Story
  name="Mixed directions"
  play={async ({ canvas }) => {
    const title = canvas.getByRole('heading')
    const motion = revealText(title)
    await expect(wordsIn(title)).toHaveLength(0)
    await expect(Number(getComputedStyle(title).opacity)).toBeLessThan(1)
    await motion.finished
    await expect(getComputedStyle(title).opacity).toBe('1')
  }}
>
  {#snippet template()}
    <Heading.Root
      data-motion="no-preference"
      size="display"
      >{m.motion_text_mixed()}</Heading.Root
    >
  {/snippet}
</Story>
