<script lang="ts">
  import { Popover } from '@ark-ui/svelte/popover'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { usePopoverVariants } from './context'

  interface Props extends Popover.ContentProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = usePopoverVariants()
</script>

<Popover.Content
  data-component="Popover.Content"
  bind:ref
  class={cx(tw.slots.content(), className)}
  {...props}
>
  {@render children?.()}
</Popover.Content>
