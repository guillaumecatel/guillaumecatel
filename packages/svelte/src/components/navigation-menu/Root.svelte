<script lang="ts">
  import { NavigationMenu } from '@ark-ui/svelte/navigation-menu'
  import { cx } from 'tailwind-variants/utils'

  import { setNavigationMenuVariants } from './context'
  import { styles } from './styles'

  interface Props extends NavigationMenu.RootProps {}

  let {
    ref = $bindable(null),
    value = $bindable(),
    children,
    class: className,
    ...props
  }: Props = $props()

  const slots = styles()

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
