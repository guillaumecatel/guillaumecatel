<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'

  import { stat } from '@guillaumecatel/recipes/components/stat'
  import { cx, type VariantProps } from '@guillaumecatel/recipes/lib/variants'

  interface Props
    extends HTMLAttributes<HTMLParagraphElement>,
      Pick<VariantProps<typeof stat>, 'tone'> {
    ref?: HTMLParagraphElement | null
  }

  let {
    ref = $bindable(null),
    tone,
    children,
    class: className,
    ...props
  }: Props = $props()
</script>

<p
  data-component="Stat.Change"
  bind:this={ref}
  class={cx(stat({ tone }).change(), className)}
  {...props}
>
  {@render children?.()}
</p>
