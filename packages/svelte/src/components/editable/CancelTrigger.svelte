<script lang="ts">
  import { Editable } from '@ark-ui/svelte/editable'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useEditableVariants } from './context'

  interface Props extends Editable.CancelTriggerProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useEditableVariants()
</script>

<Editable.CancelTrigger
  data-component="Editable.CancelTrigger"
  bind:ref
  class={cx(tw.slots.cancelTrigger(), className)}
  {...props}
>
  {@render children?.()}
</Editable.CancelTrigger>
