<script lang="ts">
  import { NavigationMenu } from '@ark-ui/svelte/navigation-menu'
  import { cx } from 'tailwind-variants/utils'

  import { setNavigationMenuVariants } from './context'
  import { styles } from './styles'

  interface Props extends NavigationMenu.RootProviderProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const slots = styles()

  setNavigationMenuVariants({ slots })
</script>

<NavigationMenu.RootProvider
  data-component="NavigationMenu.RootProvider"
  bind:ref
  class={cx(slots.root(), className)}
  {...props}
>
  {@render children?.()}
</NavigationMenu.RootProvider>
