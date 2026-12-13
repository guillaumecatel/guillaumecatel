<script lang="ts">
  import { Collapsible } from '@ark-ui/svelte/collapsible'
  import { cx } from 'tailwind-variants/utils'

  import { useCollapsibleVariants } from './context'

  interface Props extends Collapsible.TriggerProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useCollapsibleVariants()
</script>

<Collapsible.Trigger
  data-component="Collapsible.Trigger"
  bind:ref
  class={cx(tw.slots.trigger(), className)}
  {...props}
>
  {@render children?.()}
</Collapsible.Trigger>
