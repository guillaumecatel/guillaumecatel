<script lang="ts">
  import { Toggle } from '@ark-ui/svelte/toggle'

  import { toggle } from '@guillaumecatel/recipes/components/toggle'
  import { cx, type VariantProps } from '@guillaumecatel/recipes/lib/variants'

  import { setToggleVariants } from './context'

  interface Props extends Toggle.RootProps, VariantProps<typeof toggle> {}

  let {
    ref = $bindable(null),
    pressed = $bindable(),
    children,
    class: className,
    size,
    ...props
  }: Props = $props()

  const slots = $derived(toggle({ size }))

  setToggleVariants({
    get slots() {
      return slots
    },
  })
</script>

<Toggle.Root
  data-component="Toggle.Root"
  bind:ref
  bind:pressed
  class={cx(slots.root(), className)}
  {...props}
>
  {@render children?.()}
</Toggle.Root>
