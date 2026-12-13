<script lang="ts">
  import { Slider } from '@ark-ui/svelte/slider'
  import type { VariantProps } from 'tailwind-variants/lite'
  import { cx } from 'tailwind-variants/utils'

  import { setSliderVariants } from './context'
  import { styles } from './styles'

  interface Props
    extends Slider.RootProviderProps,
      VariantProps<typeof styles> {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    size,
    ...props
  }: Props = $props()

  const slots = $derived(styles({ size }))

  setSliderVariants({
    get slots() {
      return slots
    },
  })
</script>

<Slider.RootProvider
  data-component="Slider.RootProvider"
  bind:ref
  class={cx(slots.root(), className)}
  {...props}
>
  {@render children?.()}
</Slider.RootProvider>
