<script lang="ts">
  import { Dialog } from '@ark-ui/svelte/dialog'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useDialogVariants } from './context'

  interface Props extends Dialog.TitleProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useDialogVariants()
</script>

<Dialog.Title
  data-component="Dialog.Title"
  bind:ref
  class={cx(tw.slots.title(), className)}
  {...props}
>
  {@render children?.()}
</Dialog.Title>
