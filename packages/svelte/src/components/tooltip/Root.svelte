<script lang="ts">
  import { Tooltip } from '@ark-ui/svelte/tooltip'

  import { tooltip } from '@guillaumecatel/recipes/components/tooltip'

  import { setTooltipVariants } from './context'

  interface Props extends Tooltip.RootProps {}

  let {
    open = $bindable(),
    triggerValue = $bindable(),
    children,
    ...props
  }: Props = $props()

  const slots = tooltip()

  setTooltipVariants({ slots })
</script>

<Tooltip.Root
  bind:open
  bind:triggerValue
  {...props}
>
  {@render children?.()}
</Tooltip.Root>
