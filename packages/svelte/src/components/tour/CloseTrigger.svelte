<script lang="ts">
  import { Tour } from '@ark-ui/svelte/tour'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useTourVariants } from './context'

  interface Props extends Tour.CloseTriggerProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useTourVariants()
</script>

<Tour.CloseTrigger
  data-component="Tour.CloseTrigger"
  bind:ref
  class={cx(tw.slots.closeTrigger(), className)}
  {...props}
>
  {@render children?.()}
</Tour.CloseTrigger>
