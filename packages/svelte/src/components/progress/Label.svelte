<script lang="ts">
  import { Progress } from '@ark-ui/svelte/progress'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useProgressVariants } from './context'

  interface Props extends Progress.LabelProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useProgressVariants()
</script>

<Progress.Label
  data-component="Progress.Label"
  bind:ref
  class={cx(tw.slots.label(), className)}
  {...props}
>
  {@render children?.()}
</Progress.Label>
