<script lang="ts">
  import { NavigationMenu } from '@ark-ui/svelte/navigation-menu'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useNavigationMenuVariants } from './context'

  interface Props extends NavigationMenu.ContentProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useNavigationMenuVariants()
</script>

<NavigationMenu.Content
  data-component="NavigationMenu.Content"
  bind:ref
  class={cx(tw.slots.content(), className)}
  {...props}
>
  {@render children?.()}
</NavigationMenu.Content>
