<script lang="ts">
  import { NavigationMenu } from '@ark-ui/svelte/navigation-menu'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useNavigationMenuVariants } from './context'

  interface Props extends NavigationMenu.TriggerProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useNavigationMenuVariants()
</script>

<NavigationMenu.Trigger
  data-component="NavigationMenu.Trigger"
  bind:ref
  class={cx(tw.slots.trigger(), className)}
  {...props}
>
  {@render children?.()}
</NavigationMenu.Trigger>
