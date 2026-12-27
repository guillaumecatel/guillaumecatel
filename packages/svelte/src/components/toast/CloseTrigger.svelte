<script lang="ts">
  import { Toast } from '@ark-ui/svelte/toast'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useToastVariants } from './context'

  interface Props extends Toast.CloseTriggerProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useToastVariants()
</script>

<Toast.CloseTrigger
  data-component="Toast.CloseTrigger"
  bind:ref
  class={cx(tw.slots.closeTrigger(), className)}
  {...props}
>
  {@render children?.()}
</Toast.CloseTrigger>
