<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'
  import { cx } from 'tailwind-variants/utils'

  import { useCardVariants } from './context'

  interface Props extends HTMLAttributes<HTMLDivElement> {
    ref?: HTMLDivElement | null
  }

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useCardVariants()
</script>

<div
  data-component="Card.Body"
  bind:this={ref}
  class={cx(tw.slots.body(), className)}
  {...props}
>
  {@render children?.()}
</div>
