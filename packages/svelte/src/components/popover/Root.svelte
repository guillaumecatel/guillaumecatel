<script lang="ts">
  import { Popover } from '@ark-ui/svelte/popover'

  import { setPopoverVariants } from './context'
  import { styles } from './styles'

  interface Props extends Popover.RootProps {}

  let {
    open = $bindable(),
    triggerValue = $bindable(),
    children,
    ...props
  }: Props = $props()

  const slots = styles()

  setPopoverVariants({ slots })
</script>

<Popover.Root
  bind:open
  bind:triggerValue
  {...props}
>
  {@render children?.()}
</Popover.Root>
