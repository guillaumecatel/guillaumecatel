<script lang="ts">
  import { Tour } from '@ark-ui/svelte/tour'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useTourVariants } from './context'

  interface Props extends Tour.SpotlightProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useTourVariants()
</script>

<Tour.Spotlight
  data-component="Tour.Spotlight"
  bind:ref
  class={cx(tw.slots.spotlight(), className)}
  {...props}
>
  {@render children?.()}
</Tour.Spotlight>
