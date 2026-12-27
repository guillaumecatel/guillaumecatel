<script lang="ts">
  import { Checkbox } from '@ark-ui/svelte/checkbox'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useCheckboxVariants } from './context'

  interface Props extends Checkbox.ControlProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useCheckboxVariants()
</script>

<Checkbox.Control
  data-component="Checkbox.Control"
  bind:ref
  class={cx(tw.slots.control(), className)}
  {...props}
>
  {@render children?.()}
</Checkbox.Control>
