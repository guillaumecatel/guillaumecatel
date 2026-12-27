<script lang="ts">
  import { NavigationMenu } from '@ark-ui/svelte/navigation-menu'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useNavigationMenuVariants } from './context'

  interface Props extends NavigationMenu.ViewportPositionerProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useNavigationMenuVariants()
</script>

<NavigationMenu.ViewportPositioner
  data-component="NavigationMenu.ViewportPositioner"
  bind:ref
  class={cx(tw.slots.viewportPositioner(), className)}
  {...props}
>
  {@render children?.()}
</NavigationMenu.ViewportPositioner>
