<script lang="ts">
  import { NavigationMenu } from '@ark-ui/svelte/navigation-menu'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useNavigationMenuVariants } from './context'

  interface Props extends NavigationMenu.ListProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useNavigationMenuVariants()
</script>

<NavigationMenu.List
  data-component="NavigationMenu.List"
  bind:ref
  class={cx(tw.slots.list(), className)}
  {...props}
>
  {@render children?.()}
</NavigationMenu.List>
