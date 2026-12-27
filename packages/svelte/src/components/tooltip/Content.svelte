<script lang="ts">
  import { Tooltip } from '@ark-ui/svelte/tooltip'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useTooltipVariants } from './context'

  interface Props extends Tooltip.ContentProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useTooltipVariants()
</script>

<Tooltip.Content
  data-component="Tooltip.Content"
  bind:ref
  class={cx(tw.slots.content(), className)}
  {...props}
>
  {@render children?.()}
</Tooltip.Content>
