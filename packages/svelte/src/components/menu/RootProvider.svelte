<script lang="ts">
  import { Menu } from '@ark-ui/svelte/menu'

  import { setMenuVariants } from './context'
  import { styles } from './styles'

  interface Props extends Menu.RootProviderProps {}

  let { children, ...props }: Props = $props()

  const slots = styles()

  setMenuVariants({ slots })
</script>

<Menu.RootProvider {...props}> {@render children?.()} </Menu.RootProvider>
