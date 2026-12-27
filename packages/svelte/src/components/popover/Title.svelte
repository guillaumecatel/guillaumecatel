<script lang="ts">
  import { Popover } from '@ark-ui/svelte/popover'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { usePopoverVariants } from './context'

  interface Props extends Popover.TitleProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = usePopoverVariants()
</script>

<Popover.Title
  data-component="Popover.Title"
  bind:ref
  class={cx(tw.slots.title(), className)}
  {...props}
>
  {@render children?.()}
</Popover.Title>
