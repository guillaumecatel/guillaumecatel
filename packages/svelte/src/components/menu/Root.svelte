<script lang="ts">
  import { Menu } from '@ark-ui/svelte/menu'

  import { setMenuVariants } from './context'
  import { styles } from './styles'

  interface Props extends Menu.RootProps {}

  let {
    open = $bindable(),
    highlightedValue = $bindable(),
    triggerValue = $bindable(),
    children,
    ...props
  }: Props = $props()

  const slots = styles()

  setMenuVariants({ slots })
</script>

<Menu.Root
  bind:open
  bind:highlightedValue
  bind:triggerValue
  {...props}
>
  {@render children?.()}
</Menu.Root>
