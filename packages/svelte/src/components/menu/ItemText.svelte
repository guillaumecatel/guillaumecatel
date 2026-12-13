<script lang="ts">
  import { Menu } from '@ark-ui/svelte/menu'
  import { cx } from 'tailwind-variants/utils'

  import { useMenuVariants } from './context'

  interface Props extends Menu.ItemTextProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useMenuVariants()
</script>

<Menu.ItemText
  data-component="Menu.ItemText"
  bind:ref
  class={cx(tw.slots.itemText(), className)}
  {...props}
>
  {@render children?.()}
</Menu.ItemText>
