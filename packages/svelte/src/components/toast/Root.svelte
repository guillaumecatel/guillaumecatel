<script lang="ts">
  import { Toast } from '@ark-ui/svelte/toast'

  import { toast } from '@guillaumecatel/recipes/components/toast'
  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { setToastVariants } from './context'

  interface Props extends Toast.RootProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const slots = toast()

  setToastVariants({ slots })
</script>

<Toast.Root
  data-component="Toast.Root"
  bind:ref
  class={cx(slots.root(), className)}
  {...props}
>
  {@render children?.()}
</Toast.Root>
