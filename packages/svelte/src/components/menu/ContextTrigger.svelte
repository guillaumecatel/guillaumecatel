<script lang="ts">
  import { Menu } from '@ark-ui/svelte/menu'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useMenuVariants } from './context'

  interface Props extends Menu.ContextTriggerProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useMenuVariants()
</script>

<Menu.ContextTrigger
  data-component="Menu.ContextTrigger"
  bind:ref
  class={cx(tw.slots.contextTrigger(), className)}
  {...props}
>
  {@render children?.()}
</Menu.ContextTrigger>
