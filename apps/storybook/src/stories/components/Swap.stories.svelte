<script
  lang="ts"
  module
>
  import CheckIcon from '@lucide/svelte/icons/check'
  import MoonIcon from '@lucide/svelte/icons/moon'
  import PauseIcon from '@lucide/svelte/icons/pause'
  import PlayIcon from '@lucide/svelte/icons/play'
  import SunIcon from '@lucide/svelte/icons/sun'
  import Volume2Icon from '@lucide/svelte/icons/volume-2'
  import VolumeXIcon from '@lucide/svelte/icons/volume-x'
  import XIcon from '@lucide/svelte/icons/x'
  import { defineMeta } from '@storybook/svelte-vite'
  import { expect, waitFor } from 'storybook/test'
  import type { ComponentProps } from 'svelte'

  import * as Button from '@guillaumecatel/svelte/components/button'
  import * as Swap from '@guillaumecatel/svelte/components/swap'

  import { m } from '../../translations/messages.js'

  type Args = ComponentProps<typeof Swap.Root>

  // A toggle button per effect: its name stays the same, `aria-pressed` tells the state.
  const DEMOS = {
    fade: {
      label: m.swap_favorite,
      on: CheckIcon,
      off: XIcon,
    },
    scale: {
      label: m.swap_mute,
      on: VolumeXIcon,
      off: Volume2Icon,
    },
    rotate: {
      label: m.swap_dark_mode,
      on: MoonIcon,
      off: SunIcon,
    },
    flip: {
      label: m.common_pause,
      on: PauseIcon,
      off: PlayIcon,
    },
  } as const

  const { Story } = defineMeta({
    title: 'Components/Swap',
    component: Swap.Root,
    parameters: {
      docs: {
        description: {
          component:
            'A component for swapping between two visual states with optional animation.',
        },
      },
    },
    argTypes: {
      swap: {
        control: { type: 'boolean' },
      },
      effect: {
        control: { type: 'select' },
        options: ['fade', 'scale', 'rotate', 'flip'],
      },
    },
    args: {
      effect: 'fade',
    },
    render: template,
    tags: ['autodocs'],
  })
</script>
{#snippet template(args: Args)}
  {let pressed = $state(false)}
  {@const demo = DEMOS[args.effect ?? 'fade']}

  <Button.Root
    type="button"
    variant="outline"
    tone="neutral"
    iconOnly
    aria-label={demo.label()}
    aria-pressed={args.swap ?? pressed}
    onclick={() => (pressed = !pressed)}
  >
    <Swap.Root
      {...args}
      swap={args.swap ?? pressed}
    >
      {#each ['on', 'off'] as const as type (type)}
        {@const Glyph = demo[type]}
        <Swap.Indicator {type}>
          <Glyph aria-hidden="true" />
        </Swap.Indicator>
      {/each}
    </Swap.Root>
  </Button.Root>
{/snippet}

<Story
  name="Fade"
  play={async ({ canvas, canvasElement, userEvent }) => {
    const button = canvas.getByRole('button', { name: m.swap_favorite() })
    const indicator = (type: string) =>
      canvasElement.querySelector(
        `[data-part="indicator"][data-type="${type}"]`,
      )

    await expect(button).toHaveAttribute('aria-pressed', 'false')
    await expect(indicator('off')).toBeVisible()
    await expect(indicator('on')).not.toBeVisible()

    await userEvent.click(button)

    await expect(button).toHaveAttribute('aria-pressed', 'true')
    await expect(indicator('on')).toHaveAttribute('data-state', 'open')
    // Presence hides the leaving indicator once its exit animation ends.
    await waitFor(() => expect(indicator('off')).not.toBeVisible())
  }}
/>

<Story
  name="Scale"
  args={{ effect: 'scale' }}
/>

<Story
  name="Rotate"
  args={{ effect: 'rotate' }}
/>

<Story
  name="Flip"
  args={{ effect: 'flip' }}
/>

<Story
  name="Swapped"
  args={{ swap: true }}
/>

<Story
  name="Root provider"
  play={async ({ canvas, userEvent }) => {
    const button = canvas.getByRole('button', { name: m.swap_mute() })
    await userEvent.click(button)
    // The hook outside the component exposes its state.
    await expect(canvas.getByTestId('swap')).toHaveTextContent('true')
    await expect(button).toHaveAttribute('aria-pressed', 'true')
  }}
>
  {#snippet template(args)}
    {let pressed = $state(false)}
    {const swap = Swap.useSwap(() => ({ swap: pressed }))}

    <Button.Root
      type="button"
      variant="outline"
      tone="neutral"
      iconOnly
      aria-label={m.swap_mute()}
      aria-pressed={pressed}
      onclick={() => (pressed = !pressed)}
    >
      <Swap.RootProvider
        value={swap}
        effect={args.effect}
      >
        <Swap.Indicator type="on"><VolumeXIcon /></Swap.Indicator>
        <Swap.Indicator type="off"><Volume2Icon /></Swap.Indicator>
      </Swap.RootProvider>
    </Button.Root>
    <output data-testid="swap">{swap().swap}</output>
  {/snippet}
</Story>
