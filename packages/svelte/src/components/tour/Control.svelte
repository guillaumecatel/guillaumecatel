<script lang="ts">
  import { Tour } from '@ark-ui/svelte/tour'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useTourVariants } from './context'

  interface Props extends Tour.ControlProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useTourVariants()
</script>

<Tour.Control
  data-component="Tour.Control"
  bind:ref
  class={cx(tw.slots.control(), className)}
  {...props}
>
  {@render children?.()}
</Tour.Control>
