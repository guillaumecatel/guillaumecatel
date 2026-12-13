<script lang="ts">
  import { Editable } from '@ark-ui/svelte/editable'
  import { cx } from 'tailwind-variants/utils'

  import { useEditableVariants } from './context'

  interface Props extends Editable.ControlProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useEditableVariants()
</script>

<Editable.Control
  data-component="Editable.Control"
  bind:ref
  class={cx(tw.slots.control(), className)}
  {...props}
>
  {@render children?.()}
</Editable.Control>
