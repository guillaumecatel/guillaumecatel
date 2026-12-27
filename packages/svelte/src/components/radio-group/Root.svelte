<script lang="ts">
  import { RadioGroup } from '@ark-ui/svelte/radio-group'

  import { radioGroup } from '@guillaumecatel/recipes/components/radio-group'
  import { cx, type VariantProps } from '@guillaumecatel/recipes/lib/variants'

  import { setRadioGroupVariants } from './context'

  interface Props
    extends RadioGroup.RootProps,
      VariantProps<typeof radioGroup> {}

  let {
    ref = $bindable(null),
    value = $bindable(),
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

<RadioGroup.Root
  data-component="RadioGroup.Root"
  bind:ref
  bind:value
  class={cx(slots.root(), className)}
  {...props}
>
  {@render children?.()}
</RadioGroup.Root>
