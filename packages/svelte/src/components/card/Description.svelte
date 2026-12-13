<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'
  import { cx } from 'tailwind-variants/utils'

  import { useCardVariants } from './context'

  interface Props extends HTMLAttributes<HTMLParagraphElement> {
    ref?: HTMLParagraphElement | null
  }

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useCardVariants()
</script>

<p
  data-component="Card.Description"
  bind:this={ref}
  class={cx(tw.slots.description(), className)}
  {...props}
>
  {@render children?.()}
</p>
