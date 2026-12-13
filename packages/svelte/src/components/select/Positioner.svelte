<script lang="ts">
  import { Select } from '@ark-ui/svelte/select'
  import { cx } from 'tailwind-variants/utils'

  import { useSelectVariants } from './context'

  interface Props extends Select.PositionerProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useSelectVariants()
</script>

<Select.Positioner
  data-component="Select.Positioner"
  bind:ref
  class={cx(tw.slots.positioner(), className)}
  {...props}
>
  {@render children?.()}
</Select.Positioner>
