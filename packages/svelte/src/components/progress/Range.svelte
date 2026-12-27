<script lang="ts">
  import { Progress } from '@ark-ui/svelte/progress'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useProgressVariants } from './context'

  interface Props extends Progress.RangeProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useProgressVariants()
</script>

<Progress.Range
  data-component="Progress.Range"
  bind:ref
  class={cx(tw.slots.range(), className)}
  {...props}
>
  {@render children?.()}
</Progress.Range>
