<script lang="ts">
  import { Steps } from '@ark-ui/svelte/steps'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useStepsVariants } from './context'

  interface Props extends Steps.IndicatorProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useStepsVariants()
</script>

<Steps.Indicator
  data-component="Steps.Indicator"
  bind:ref
  class={cx(tw.slots.indicator(), className)}
  {...props}
>
  {@render children?.()}
</Steps.Indicator>
