<script lang="ts">
  import { Menu } from '@ark-ui/svelte/menu'
  import { cx } from 'tailwind-variants/utils'

  import { useMenuVariants } from './context'

  interface Props extends Omit<Menu.SeparatorProps, 'children'> {}

  let { ref = $bindable(null), class: className, ...props }: Props = $props()

  const tw = useMenuVariants()
</script>

<Menu.Separator
  data-component="Menu.Separator"
  bind:ref
  class={cx(tw.slots.separator(), className)}
  {...props}
/>
