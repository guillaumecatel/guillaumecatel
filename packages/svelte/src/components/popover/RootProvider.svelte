<script lang="ts">
  import { Popover } from '@ark-ui/svelte/popover'

  import { popover } from '@guillaumecatel/recipes/components/popover'

  import { setPopoverVariants } from './context'

  interface Props extends Popover.RootProviderProps {}

  let { children, ...props }: Props = $props()

  const slots = popover()

  setPopoverVariants({ slots })
</script>

<Popover.RootProvider {...props}> {@render children?.()} </Popover.RootProvider>
