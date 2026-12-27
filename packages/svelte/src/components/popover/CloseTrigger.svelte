<script lang="ts">
  import { Popover } from '@ark-ui/svelte/popover'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { usePopoverVariants } from './context'

  interface Props extends Popover.CloseTriggerProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = usePopoverVariants()
</script>

<Popover.CloseTrigger
  data-component="Popover.CloseTrigger"
  bind:ref
  class={cx(tw.slots.closeTrigger(), className)}
  {...props}
>
  {@render children?.()}
</Popover.CloseTrigger>
