<script lang="ts">
  import { NavigationMenu } from '@ark-ui/svelte/navigation-menu'

  import { navigationMenu } from '@guillaumecatel/recipes/components/navigation-menu'
  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { setNavigationMenuVariants } from './context'

  interface Props extends NavigationMenu.RootProps {}

  let {
    ref = $bindable(null),
    value = $bindable(),
    children,
    class: className,
    ...props
  }: Props = $props()

  const slots = navigationMenu()

  setNavigationMenuVariants({ slots })
</script>

<NavigationMenu.Root
  data-component="NavigationMenu.Root"
  bind:ref
  bind:value
  class={cx(slots.root(), className)}
  {...props}
>
  {@render children?.()}
</NavigationMenu.Root>
