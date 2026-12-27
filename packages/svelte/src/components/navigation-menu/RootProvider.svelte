<script lang="ts">
  import { NavigationMenu } from '@ark-ui/svelte/navigation-menu'

  import { navigationMenu } from '@guillaumecatel/recipes/components/navigation-menu'
  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { setNavigationMenuVariants } from './context'

  interface Props extends NavigationMenu.RootProviderProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const slots = navigationMenu()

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
