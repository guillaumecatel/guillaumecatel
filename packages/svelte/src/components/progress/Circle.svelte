<script lang="ts">
  import { Progress } from '@ark-ui/svelte/progress'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useProgressVariants } from './context'

  interface Props extends Progress.CircleProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useProgressVariants()
</script>

<Progress.Circle
  data-component="Progress.Circle"
  bind:ref
  class={cx(tw.slots.circle(), className)}
  {...props}
>
  {@render children?.()}
</Progress.Circle>
