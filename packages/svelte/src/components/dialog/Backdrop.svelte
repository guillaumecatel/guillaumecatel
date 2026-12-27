<script lang="ts">
  import { Dialog } from '@ark-ui/svelte/dialog'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useDialogVariants } from './context'

  interface Props extends Dialog.BackdropProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useDialogVariants()
</script>

<Dialog.Backdrop
  data-component="Dialog.Backdrop"
  bind:ref
  class={cx(tw.slots.backdrop(), className)}
  {...props}
>
  {@render children?.()}
</Dialog.Backdrop>
