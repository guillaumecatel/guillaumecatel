<script lang="ts">
  import { RadioGroup } from '@ark-ui/svelte/radio-group'
  import type { VariantProps } from 'tailwind-variants/lite'
  import { cx } from 'tailwind-variants/utils'

  import { setRadioGroupVariants } from './context'
  import { styles } from './styles'

  interface Props
    extends RadioGroup.RootProviderProps,
      VariantProps<typeof styles> {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    size,
    ...props
  }: Props = $props()

  const slots = $derived(styles({ size }))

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
