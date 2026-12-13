<script lang="ts">
  import { Splitter } from '@ark-ui/svelte/splitter'
  import { cx } from 'tailwind-variants/utils'

  import { setSplitterVariants } from './context'
  import { styles } from './styles'

  interface Props extends Splitter.RootProviderProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const slots = styles()

  setSplitterVariants({ slots })
</script>

<Splitter.RootProvider
  data-component="Splitter.RootProvider"
  bind:ref
  class={cx(slots.root(), className)}
  {...props}
>
  {@render children?.()}
</Splitter.RootProvider>
