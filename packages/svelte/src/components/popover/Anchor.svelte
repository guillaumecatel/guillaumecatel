<script lang="ts">
  import { Popover } from '@ark-ui/svelte/popover'
  import { cx } from 'tailwind-variants/utils'

  import { usePopoverVariants } from './context'

  interface Props extends Popover.AnchorProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = usePopoverVariants()
</script>

<Popover.Anchor
  data-component="Popover.Anchor"
  bind:ref
  class={cx(tw.slots.anchor(), className)}
  {...props}
>
  {@render children?.()}
</Popover.Anchor>
