<script lang="ts">
  import { Popover } from '@ark-ui/svelte/popover'

  import { popover } from '@guillaumecatel/recipes/components/popover'

  import { setPopoverVariants } from './context'

  interface Props extends Popover.RootProps {}

  let {
    open = $bindable(),
    triggerValue = $bindable(),
    children,
    ...props
  }: Props = $props()

  const slots = popover()

  setPopoverVariants({ slots })
</script>

<Popover.Root
  bind:open
  bind:triggerValue
  {...props}
>
  {@render children?.()}
</Popover.Root>
