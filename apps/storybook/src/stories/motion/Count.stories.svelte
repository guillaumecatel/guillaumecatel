<script
  lang="ts"
  module
>
  import { defineMeta } from '@storybook/svelte-vite'
  import { expect, waitFor } from 'storybook/test'

  import { attach } from '@guillaumecatel/motion/attach'
  import { type CountOptions, count } from '@guillaumecatel/motion/count'
  import * as Button from '@guillaumecatel/svelte/components/button'
  import * as Heading from '@guillaumecatel/svelte/components/heading'
  import * as Text from '@guillaumecatel/svelte/components/text'
  import * as Inline from '@guillaumecatel/svelte/layout/inline'
  import * as Stack from '@guillaumecatel/svelte/layout/stack'

  import { m } from '../../translations/messages.js'
  import { getLocale } from '../../translations/runtime.js'

  type Args = Pick<CountOptions, 'duration' | 'easing'>

  const LISTENERS = 1_284_300
  const RATING = 4.75

  const { Story } = defineMeta({
    title: 'Motion/Count',
    parameters: {
      docs: {
        description: {
          component:
            'Counts up to the number an element shows (`to`), written in the language of the page or by `format`. The number is in the page from the start, for search engines and screen readers, and nothing around it moves while it counts. `duration.long` is made for it.',
        },
      },
    },
    args: { duration: 'long', easing: 'emphasized' } satisfies Args as Args,
    argTypes: {
      duration: {
        control: 'inline-radio',
        options: ['instant', 'fast', 'normal', 'slow', 'long'],
      },
      easing: {
        control: 'select',
        options: ['standard', 'decelerate', 'accelerate', 'emphasized'],
      },
    },
    tags: ['autodocs'],
  })

  const write = (value: number, decimals = 0) =>
    new Intl.NumberFormat(getLocale(), {
      minimumFractionDigits: decimals,
    }).format(value)

  /** As the queries read it: French groups digits with a no-break space. */
  const shown = (text: string) => text.replace(/\s/g, ' ')
</script>

<script lang="ts">
  /** A new key creates the numbers again, and their animation with them. */
  let run = $state(0)
</script>

<Story
  name="Default"
  play={async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole('button', { name: m.common_replay() }),
    )
    await waitFor(
      () => {
        expect(canvas.getByText(shown(write(LISTENERS)))).toBeVisible()
        expect(canvas.getByText(write(RATING, 2))).toBeVisible()
      },
      { timeout: 5000 },
    )
  }}
>
  {#snippet template(args: Args)}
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
        <Inline.Root gap="2xl">
          <Stack.Root gap="xs">
            <Heading.Root
              size="display"
              class="tabular-nums"
              {@attach attach(count, { ...args, to: LISTENERS })}
              >{write(LISTENERS)}</Heading.Root
            >
            <Text.Root tone="muted">{m.motion_count_listeners()}</Text.Root>
          </Stack.Root>
          <Stack.Root gap="xs">
            <Heading.Root
              size="display"
              class="tabular-nums"
              {@attach attach(count, { ...args, to: RATING })}
              >{write(RATING, 2)}</Heading.Root
            >
            <Text.Root tone="muted">{m.motion_count_rating()}</Text.Root>
          </Stack.Root>
        </Inline.Root>
      {/key}
    </Stack.Root>
  {/snippet}
</Story>

<!-- The tests run with reduced motion: this one sets its own. -->
<Story
  name="Full motion"
  play={async ({ canvas }) => {
    const number = canvas.getByRole('heading')
    const [node] = number.childNodes
    const final = write(RATING, 2)
    const style = number.getAttribute('style')

    // The number is there until it plays.
    const motion = count(number, { to: RATING, autoplay: false })
    await expect(number).toHaveTextContent(final)
    const width = number.offsetWidth
    motion.play()
    await expect(number).toHaveTextContent(write(0, 2))
    // Nothing moves around it.
    await expect(number.offsetWidth).toBe(width)
    await waitFor(() => expect(number.textContent).not.toBe(write(0, 2)))
    await expect(number.textContent).not.toBe(final)
    await motion.finished
    await expect(number).toHaveTextContent(final)
    await expect(number.childNodes[0]).toBe(node)
    await expect(number.getAttribute('style')).toBe(style)

    // Reverted on its way, the number is back at once.
    const interrupted = count(number, {
      to: RATING,
      format: (value) => `${value} / 5`,
    })
    await expect(number).toHaveTextContent('0 / 5')
    interrupted.revert()
    await interrupted.finished
    await expect(number).toHaveTextContent(final)
  }}
>
  {#snippet template()}
    <Heading.Root
      data-motion="no-preference"
      style="inline-size: fit-content"
      >{write(RATING, 2)}</Heading.Root
    >
  {/snippet}
</Story>
