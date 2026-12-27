<script lang="ts">
  import { Tour } from '@ark-ui/svelte/tour'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useTourVariants } from './context'

  interface Props extends Tour.BackdropProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useTourVariants()
</script>

<Tour.Backdrop
  data-component="Tour.Backdrop"
  bind:ref
  class={cx(tw.slots.backdrop(), className)}
  {...props}
>
  {@render children?.()}
</Tour.Backdrop>
