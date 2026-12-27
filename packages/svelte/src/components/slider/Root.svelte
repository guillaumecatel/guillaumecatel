<script lang="ts">
  import { Slider } from '@ark-ui/svelte/slider'

  import { slider } from '@guillaumecatel/recipes/components/slider'
  import { cx, type VariantProps } from '@guillaumecatel/recipes/lib/variants'

  import { setSliderVariants } from './context'

  interface Props extends Slider.RootProps, VariantProps<typeof slider> {}

  let {
    ref = $bindable(null),
    value = $bindable(),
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

<Slider.Root
  data-component="Slider.Root"
  bind:ref
  bind:value
  class={cx(slots.root(), className)}
  {...props}
>
  {@render children?.()}
</Slider.Root>
