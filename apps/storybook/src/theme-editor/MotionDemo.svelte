<script lang="ts">
  import RotateCcwIcon from '@lucide/svelte/icons/rotate-ccw'
  import { onMount, untrack } from 'svelte'

  import {
    durationsOf,
    type ThemeFiles,
  } from '@guillaumecatel/design-tokens/theme'
  import * as Button from '@guillaumecatel/svelte/components/button'

  import { m } from '../translations/messages.js'
  import Hint from './Hint.svelte'

  interface Props {
    /** Name of the base theme. */
    base: string
    theme: ThemeFiles
    /** CSS variables that turn the base theme into the new one. */
    style: string
  }

  let { base, theme, style }: Props = $props()

  const durations = $derived(durationsOf(theme))
  const samples = $derived([
    {
      label: m.theme_editor_form_demo_fast(),
      duration: 'fast',
      easing: 'standard',
    },
    {
      label: m.theme_editor_form_demo_normal(),
      duration: 'normal',
      easing: 'standard',
    },
    {
      label: m.theme_editor_form_demo_slow(),
      duration: 'slow',
      easing: 'emphasized',
    },
    {
      label: m.theme_editor_form_demo_overshoot(),
      duration: 'slow',
      easing: 'overshoot',
    },
  ])

  let root: HTMLElement
  let moved = $state(false)
  let reduced = $state(false)

  // Reduced motion, from the toolbar or the system, sets the durations to 0.
  const readMotion = () => {
    reduced =
      Number.parseFloat(
        getComputedStyle(root).getPropertyValue('--ds-duration-slow'),
      ) === 0
  }
  function play() {
    readMotion()
    moved = !moved
  }
  onMount(readMotion)

  const motion = $derived(JSON.stringify(theme['motion.tokens.json']))
  let shown = untrack(() => motion)
  $effect(() => {
    if (motion === shown) return
    shown = motion
    untrack(play)
  })

  // The scheme of the editor, so the demonstration blends in.
  const { mode = 'light', contrast = 'standard' } =
    document.documentElement.dataset
</script>

<section
  bind:this={root}
  aria-label={m.theme_editor_form_demo()}
  data-theme={base}
  data-mode={mode}
  data-contrast={contrast}
  data-moved={moved}
  {style}
  class="flex flex-col items-start gap-md rounded-surface border border-border bg-bg-canvas p-md text-fg"
>
  {#each samples as { label, duration, easing } (easing + duration)}
    <div class="flex w-full flex-col gap-2xs">
      <div class="flex justify-between gap-sm text-caption">
        <span>{label}</span>
        <span class="shrink-0 text-fg-muted tabular-nums"
          >{m.theme_editor_form_milliseconds({
            value: durations[duration] ?? 0,
          })}</span
        >
      </div>
      <!-- Room on the sides for the overshoot. -->
      <div
        class="rounded-full bg-control-track px-sm"
        aria-hidden="true"
      >
        <div class="relative h-lg">
          <span
            class={[
              'absolute top-0 size-lg rounded-full bg-action-solid',
              moved ? 'start-[calc(100%-var(--ds-space-lg))]' : 'start-0',
            ]}
            style:transition={`inset-inline-start var(--ds-duration-${duration}) var(--ds-easing-${easing})`}
          ></span>
        </div>
      </div>
    </div>
  {/each}
  {#if reduced}
    <Hint>{m.theme_editor_form_demo_reduced()}</Hint>
  {/if}
  <Button.Root
    size="sm"
    variant="outline"
    tone="neutral"
    onclick={play}
  >
    <RotateCcwIcon />
    {m.theme_editor_form_demo_play()}
  </Button.Root>
</section>
