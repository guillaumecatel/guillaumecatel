<script lang="ts">
  import { Slider } from '@ark-ui/svelte/slider'

  import { slider } from '@guillaumecatel/recipes/components/slider'
  import { cx, type VariantProps } from '@guillaumecatel/recipes/lib/variants'

  import { setSliderVariants } from './context'

  interface Props
    extends Slider.RootProviderProps,
      VariantProps<typeof slider> {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    size,
    ...props
  }: Props = $props()

  const slots = $derived(slider({ size }))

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
