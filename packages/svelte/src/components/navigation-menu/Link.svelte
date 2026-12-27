<script lang="ts">
  import { NavigationMenu } from '@ark-ui/svelte/navigation-menu'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useNavigationMenuVariants } from './context'

  interface Props extends NavigationMenu.LinkProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useNavigationMenuVariants()
</script>

<NavigationMenu.Link
  data-component="NavigationMenu.Link"
  bind:ref
  class={cx(tw.slots.link(), className)}
  {...props}
>
  {@render children?.()}
</NavigationMenu.Link>
