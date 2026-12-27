<script lang="ts">
  import { Field } from '@ark-ui/svelte/field'

  import { field } from '@guillaumecatel/recipes/components/field'
  import { cx, type VariantProps } from '@guillaumecatel/recipes/lib/variants'

  import { setFieldVariants } from './context'

  interface Props extends Field.RootProps, VariantProps<typeof field> {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    size,
    ...props
  }: Props = $props()

  const slots = $derived(field({ size }))

  setFieldVariants({
    get slots() {
      return slots
    },
  })
</script>

<Field.Root
  data-component="Field.Root"
  bind:ref
  class={cx(slots.root(), className)}
  {...props}
>
  {@render children?.()}
</Field.Root>
