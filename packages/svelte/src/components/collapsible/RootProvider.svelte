<script lang="ts">
  import { Collapsible } from '@ark-ui/svelte/collapsible'
  import { cx } from 'tailwind-variants/utils'

  import { setCollapsibleVariants } from './context'
  import { styles } from './styles'

  interface Props extends Collapsible.RootProviderProps {}

  let {
    ref = $bindable(null),
    value,
    children,
    class: className,
    ...props
  }: Props = $props()

  const slots = styles()

  setCollapsibleVariants({ slots })
</script>

<Collapsible.RootProvider
  data-component="Collapsible.RootProvider"
  bind:ref
  {value}
  class={cx(slots.root(), className)}
  {...props}
>
  {@render children?.()}
</Collapsible.RootProvider>
