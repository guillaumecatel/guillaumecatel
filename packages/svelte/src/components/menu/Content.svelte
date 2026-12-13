<script lang="ts">
  import { Menu } from '@ark-ui/svelte/menu'
  import { cx } from 'tailwind-variants/utils'

  import { useMenuVariants } from './context'

  interface Props extends Menu.ContentProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useMenuVariants()
</script>

<Menu.Content
  data-component="Menu.Content"
  bind:ref
  class={cx(tw.slots.content(), className)}
  {...props}
>
  {@render children?.()}
</Menu.Content>
