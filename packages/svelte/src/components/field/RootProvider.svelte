<script lang="ts">
  import { Field } from '@ark-ui/svelte/field'
  import type { VariantProps } from 'tailwind-variants/lite'
  import { cx } from 'tailwind-variants/utils'

  import { setFieldVariants } from './context'
  import { styles } from './styles'

  interface Props
    extends Field.RootProviderProps,
      VariantProps<typeof styles> {}

  let { children, class: className, size, ...props }: Props = $props()

  const slots = $derived(styles({ size }))

  setFieldVariants({
    get slots() {
      return slots
    },
  })
</script>

<Field.RootProvider
  data-component="Field.RootProvider"
  class={cx(slots.root(), className)}
  {...props}
>
  {@render children?.()}
</Field.RootProvider>
