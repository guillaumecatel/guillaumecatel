<script lang="ts">
  import { Toast } from '@ark-ui/svelte/toast'
  import { cx } from 'tailwind-variants/utils'

  import { setToastVariants } from './context'
  import { styles } from './styles'

  interface Props extends Toast.RootProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const slots = styles()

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
