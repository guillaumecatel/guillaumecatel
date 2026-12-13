<script lang="ts">
  import { Editable } from '@ark-ui/svelte/editable'
  import { cx } from 'tailwind-variants/utils'

  import { useEditableVariants } from './context'

  interface Props extends Editable.LabelProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useEditableVariants()
</script>

<Editable.Label
  data-component="Editable.Label"
  bind:ref
  class={cx(tw.slots.label(), className)}
  {...props}
>
  {@render children?.()}
</Editable.Label>
