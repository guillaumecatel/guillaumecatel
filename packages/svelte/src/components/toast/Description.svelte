<script lang="ts">
  import { Toast } from '@ark-ui/svelte/toast'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useToastVariants } from './context'

  interface Props extends Toast.DescriptionProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useToastVariants()
</script>

<Toast.Description
  data-component="Toast.Description"
  bind:ref
  class={cx(tw.slots.description(), className)}
  {...props}
>
  {@render children?.()}
</Toast.Description>
