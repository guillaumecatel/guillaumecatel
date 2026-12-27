<script lang="ts">
  import { Editable } from '@ark-ui/svelte/editable'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useEditableVariants } from './context'

  interface Props extends Editable.AreaProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useEditableVariants()
</script>

<Editable.Area
  data-component="Editable.Area"
  bind:ref
  class={cx(tw.slots.area(), className)}
  {...props}
>
  {@render children?.()}
</Editable.Area>
