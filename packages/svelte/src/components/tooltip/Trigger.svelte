<script lang="ts">
  import { Tooltip } from '@ark-ui/svelte/tooltip'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useTooltipVariants } from './context'

  interface Props extends Tooltip.TriggerProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useTooltipVariants()
</script>

<Tooltip.Trigger
  data-component="Tooltip.Trigger"
  bind:ref
  class={cx(tw.slots.trigger(), className)}
  {...props}
>
  {@render children?.()}
</Tooltip.Trigger>
