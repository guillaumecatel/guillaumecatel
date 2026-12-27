<script lang="ts">
  import { Popover } from '@ark-ui/svelte/popover'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { usePopoverVariants } from './context'

  interface Props extends Popover.DescriptionProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = usePopoverVariants()
</script>

<Popover.Description
  data-component="Popover.Description"
  bind:ref
  class={cx(tw.slots.description(), className)}
  {...props}
>
  {@render children?.()}
</Popover.Description>
