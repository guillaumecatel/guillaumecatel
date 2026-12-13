<script lang="ts">
  import { Drawer } from '@ark-ui/svelte/drawer'
  import { cx } from 'tailwind-variants/utils'

  import { useDrawerVariants } from './context'

  interface Props extends Drawer.TriggerProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useDrawerVariants()
</script>

<Drawer.Trigger
  data-component="Drawer.Trigger"
  bind:ref
  class={cx(tw.slots.trigger(), className)}
  {...props}
>
  {@render children?.()}
</Drawer.Trigger>
