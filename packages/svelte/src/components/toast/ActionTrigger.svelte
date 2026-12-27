<script lang="ts">
  import { Toast } from '@ark-ui/svelte/toast'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useToastVariants } from './context'

  interface Props extends Toast.ActionTriggerProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useToastVariants()
</script>

<Toast.ActionTrigger
  data-component="Toast.ActionTrigger"
  bind:ref
  class={cx(tw.slots.actionTrigger(), className)}
  {...props}
>
  {@render children?.()}
</Toast.ActionTrigger>
