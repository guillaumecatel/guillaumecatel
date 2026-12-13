<script lang="ts">
  import { Slider } from '@ark-ui/svelte/slider'
  import type { VariantProps } from 'tailwind-variants/lite'
  import { cx } from 'tailwind-variants/utils'

  import { setSliderVariants } from './context'
  import { styles } from './styles'

  interface Props extends Slider.RootProps, VariantProps<typeof styles> {}

  let {
    ref = $bindable(null),
    value = $bindable(),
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

<Slider.Root
  data-component="Slider.Root"
  bind:ref
  bind:value
  class={cx(slots.root(), className)}
  {...props}
>
  {@render children?.()}
</Slider.Root>
