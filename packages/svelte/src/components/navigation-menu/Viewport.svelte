<script lang="ts">
  import { NavigationMenu } from '@ark-ui/svelte/navigation-menu'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useNavigationMenuVariants } from './context'

  interface Props extends NavigationMenu.ViewportProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useNavigationMenuVariants()
</script>

<NavigationMenu.Viewport
  data-component="NavigationMenu.Viewport"
  bind:ref
  class={cx(tw.slots.viewport(), className)}
  {...props}
>
  {@render children?.()}
</NavigationMenu.Viewport>
