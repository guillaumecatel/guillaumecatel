<script lang="ts">
  import { Tooltip } from '@ark-ui/svelte/tooltip'

  import { tooltip } from '@guillaumecatel/recipes/components/tooltip'

  import { setTooltipVariants } from './context'

  interface Props extends Tooltip.RootProviderProps {}

  let { children, ...props }: Props = $props()

  const slots = tooltip()

  setTooltipVariants({ slots })
</script>

<Tooltip.RootProvider {...props}> {@render children?.()} </Tooltip.RootProvider>
