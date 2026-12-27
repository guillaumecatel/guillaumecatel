<script lang="ts">
  import { Menu } from '@ark-ui/svelte/menu'

  import { menu } from '@guillaumecatel/recipes/components/menu'

  import { setMenuVariants } from './context'

  interface Props extends Menu.RootProviderProps {}

  let { children, ...props }: Props = $props()

  const slots = menu()

  setMenuVariants({ slots })
</script>

<Menu.RootProvider {...props}> {@render children?.()} </Menu.RootProvider>
