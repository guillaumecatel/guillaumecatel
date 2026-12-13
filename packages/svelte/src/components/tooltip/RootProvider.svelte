<script lang="ts">
  import { Tooltip } from '@ark-ui/svelte/tooltip'

  import { setTooltipVariants } from './context'
  import { styles } from './styles'

  interface Props extends Tooltip.RootProviderProps {}

  let { children, ...props }: Props = $props()

  const slots = styles()

  setTooltipVariants({ slots })
</script>

<Tooltip.RootProvider {...props}> {@render children?.()} </Tooltip.RootProvider>
