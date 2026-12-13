<script lang="ts">
  import { Popover } from '@ark-ui/svelte/popover'

  import { setPopoverVariants } from './context'
  import { styles } from './styles'

  interface Props extends Popover.RootProviderProps {}

  let { children, ...props }: Props = $props()

  const slots = styles()

  setPopoverVariants({ slots })
</script>

<Popover.RootProvider {...props}> {@render children?.()} </Popover.RootProvider>
