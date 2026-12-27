<script lang="ts">
  import { Progress } from '@ark-ui/svelte/progress'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useProgressVariants } from './context'

  interface Props extends Progress.CircleRangeProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useProgressVariants()
</script>

<Progress.CircleRange
  data-component="Progress.CircleRange"
  bind:ref
  class={cx(tw.slots.circleRange(), className)}
  {...props}
>
  {@render children?.()}
</Progress.CircleRange>
