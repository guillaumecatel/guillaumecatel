<script lang="ts">
  import { Splitter } from '@ark-ui/svelte/splitter'
  import { cx } from 'tailwind-variants/utils'

  import { useSplitterVariants } from './context'

  interface Props extends Splitter.PanelProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useSplitterVariants()
</script>

<Splitter.Panel
  data-component="Splitter.Panel"
  bind:ref
  class={cx(tw.slots.panel(), className)}
  {...props}
>
  {@render children?.()}
</Splitter.Panel>
