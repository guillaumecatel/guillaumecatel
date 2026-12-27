<script lang="ts">
  import { NavigationMenu } from '@ark-ui/svelte/navigation-menu'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useNavigationMenuVariants } from './context'

  interface Props extends NavigationMenu.ItemIndicatorProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useNavigationMenuVariants()
</script>

<NavigationMenu.ItemIndicator
  data-component="NavigationMenu.ItemIndicator"
  bind:ref
  class={cx(tw.slots.itemIndicator(), className)}
  {...props}
>
  {@render children?.()}
</NavigationMenu.ItemIndicator>
