<script lang="ts">
  import { Dialog } from '@ark-ui/svelte/dialog'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useDialogVariants } from './context'

  interface Props extends Dialog.DescriptionProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useDialogVariants()
</script>

<Dialog.Description
  data-component="Dialog.Description"
  bind:ref
  class={cx(tw.slots.description(), className)}
  {...props}
>
  {@render children?.()}
</Dialog.Description>
