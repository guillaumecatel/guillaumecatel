<script lang="ts">
  import { Toc } from '@ark-ui/svelte/toc'
  import { cx } from 'tailwind-variants/utils'

  import { setTocVariants } from './context'
  import { styles } from './styles'

  interface Props extends Toc.RootProviderProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const slots = styles()

  setTocVariants({ slots })
</script>

<Toc.RootProvider
  data-component="Toc.RootProvider"
  bind:ref
  class={cx(slots.root(), className)}
  {...props}
>
  {@render children?.()}
</Toc.RootProvider>
