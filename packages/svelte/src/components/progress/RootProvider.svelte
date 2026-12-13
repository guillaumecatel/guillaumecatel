<script lang="ts">
  import { Progress } from '@ark-ui/svelte/progress'
  import type { VariantProps } from 'tailwind-variants/lite'
  import { cx } from 'tailwind-variants/utils'

  import { setProgressVariants } from './context'
  import { styles } from './styles'

  interface Props
    extends Progress.RootProviderProps,
      VariantProps<typeof styles> {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    size,
    tone,
    ...props
  }: Props = $props()

  const slots = $derived(styles({ size, tone }))

  setProgressVariants({
    get slots() {
      return slots
    },
  })
</script>

<Progress.RootProvider
  data-component="Progress.RootProvider"
  bind:ref
  class={cx(slots.root(), className)}
  {...props}
>
  {@render children?.()}
</Progress.RootProvider>
