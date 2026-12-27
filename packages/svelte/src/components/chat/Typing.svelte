<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'

  import { chat } from '@guillaumecatel/recipes/components/chat'
  import { cx } from '@guillaumecatel/recipes/lib/variants'

  /**
   * Someone is writing: three dots, and the text that says it ("Mira is
   * typing…"), announced politely. Render it while they type, in the `Log`.
   */
  interface Props extends HTMLAttributes<HTMLDivElement> {
    ref?: HTMLDivElement | null
  }

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const slots = chat()
  const delays = ['0ms', '160ms', '320ms']
</script>

<div
  data-component="Chat.Typing"
  bind:this={ref}
  role="status"
  class={cx(slots.typing(), className)}
  {...props}
>
  <span
    class={slots.typingDots()}
    aria-hidden="true"
  >
    {#each delays as delay (delay)}
      <span
        class={slots.typingDot()}
        style:--typing-delay={delay}
      ></span>
    {/each}
  </span>
  {@render children?.()}
</div>
