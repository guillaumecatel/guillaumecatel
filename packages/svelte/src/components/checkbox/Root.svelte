<script lang="ts">
  import { Checkbox } from '@ark-ui/svelte/checkbox'

  import { checkbox } from '@guillaumecatel/recipes/components/checkbox'
  import { cx, type VariantProps } from '@guillaumecatel/recipes/lib/variants'

  import { setCheckboxVariants } from './context'

  interface Props extends Checkbox.RootProps, VariantProps<typeof checkbox> {}

  let {
    ref = $bindable(null),
    checked = $bindable(),
    children,
    class: className,
    size,
    ...props
  }: Props = $props()

  const slots = $derived(checkbox({ size }))

  setCheckboxVariants({
    get slots() {
      return slots
    },
  })
</script>

<Checkbox.Root
  data-component="Checkbox.Root"
  bind:ref
  bind:checked
  class={cx(slots.root(), className)}
  {...props}
>
  {@render children?.()}
</Checkbox.Root>
