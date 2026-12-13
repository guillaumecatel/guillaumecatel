<script lang="ts">
  import { Select } from '@ark-ui/svelte/select'
  import { cx } from 'tailwind-variants/utils'

  import { useSelectVariants } from './context'

  interface Props extends Select.ListProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useSelectVariants()
</script>

<Select.List
  data-component="Select.List"
  bind:ref
  class={cx(tw.slots.list(), className)}
  {...props}
>
  {@render children?.()}
</Select.List>
