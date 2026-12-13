<script lang="ts">
  import { Tooltip } from '@ark-ui/svelte/tooltip'

  import { setTooltipVariants } from './context'
  import { styles } from './styles'

  interface Props extends Tooltip.RootProps {}

  let {
    open = $bindable(),
    triggerValue = $bindable(),
    children,
    ...props
  }: Props = $props()

  const slots = styles()

  setTooltipVariants({ slots })
</script>

<Tooltip.Root
  bind:open
  bind:triggerValue
  {...props}
>
  {@render children?.()}
</Tooltip.Root>
