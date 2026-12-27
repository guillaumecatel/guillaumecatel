<script lang="ts">
  import { Splitter } from '@ark-ui/svelte/splitter'

  import { splitter } from '@guillaumecatel/recipes/components/splitter'
  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { setSplitterVariants } from './context'

  interface Props extends Splitter.RootProps {}

  let {
    ref = $bindable(null),
    size = $bindable(),
    children,
    class: className,
    ...props
  }: Props = $props()

  // zag sorts `panels` in place: pass a copy so that a $state array (a
  // proxy) is not mutated while the machine derives its props.
  const panels = $derived(props.panels && [...props.panels])

  const slots = splitter()

  setSplitterVariants({ slots })
</script>

<Splitter.Root
  data-component="Splitter.Root"
  bind:ref
  bind:size
  class={cx(slots.root(), className)}
  {...props}
  {panels}
>
  {@render children?.()}
</Splitter.Root>
