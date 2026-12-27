<script lang="ts">
  import { Toast } from '@ark-ui/svelte/toast'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useToastVariants } from './context'

  interface Props extends Toast.TitleProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useToastVariants()
</script>

<Toast.Title
  data-component="Toast.Title"
  bind:ref
  class={cx(tw.slots.title(), className)}
  {...props}
>
  {@render children?.()}
</Toast.Title>
