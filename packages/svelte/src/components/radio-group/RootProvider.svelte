<script lang="ts">
  import { RadioGroup } from '@ark-ui/svelte/radio-group'

  import { radioGroup } from '@guillaumecatel/recipes/components/radio-group'
  import { cx, type VariantProps } from '@guillaumecatel/recipes/lib/variants'

  import { setRadioGroupVariants } from './context'

  interface Props
    extends RadioGroup.RootProviderProps,
      VariantProps<typeof radioGroup> {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    size,
    ...props
  }: Props = $props()

  const slots = $derived(radioGroup({ size }))

  setRadioGroupVariants({
    get slots() {
      return slots
    },
  })
</script>

<RadioGroup.RootProvider
  data-component="RadioGroup.RootProvider"
  bind:ref
  class={cx(slots.root(), className)}
  {...props}
>
  {@render children?.()}
</RadioGroup.RootProvider>
