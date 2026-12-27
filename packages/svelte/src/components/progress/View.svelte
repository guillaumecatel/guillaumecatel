<script lang="ts">
  import { Progress } from '@ark-ui/svelte/progress'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useProgressVariants } from './context'

  interface Props extends Progress.ViewProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useProgressVariants()
</script>

<Progress.View
  data-component="Progress.View"
  bind:ref
  class={cx(tw.slots.view(), className)}
  {...props}
>
  {@render children?.()}
</Progress.View>
