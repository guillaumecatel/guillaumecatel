<script lang="ts">
  import { Tour } from '@ark-ui/svelte/tour'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useTourVariants } from './context'

  interface Props extends Tour.ArrowTipProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useTourVariants()
</script>

<Tour.ArrowTip
  data-component="Tour.ArrowTip"
  bind:ref
  class={cx(tw.slots.arrowTip(), className)}
  {...props}
>
  {@render children?.()}
</Tour.ArrowTip>
