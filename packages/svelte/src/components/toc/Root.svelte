<script lang="ts">
  import { Toc } from '@ark-ui/svelte/toc'
  import { cx } from 'tailwind-variants/utils'

  import { setTocVariants } from './context'
  import { styles } from './styles'

  interface Props extends Toc.RootProps {}

  let {
    ref = $bindable(null),
    activeIds = $bindable(),
    children,
    class: className,
    ...props
  }: Props = $props()

  const slots = styles()

  setTocVariants({ slots })
</script>

<Toc.Root
  data-component="Toc.Root"
  bind:ref
  bind:activeIds
  class={cx(slots.root(), className)}
  {...props}
>
  {@render children?.()}
</Toc.Root>
