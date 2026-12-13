<script lang="ts">
  import { SegmentGroup } from '@ark-ui/svelte/segment-group'
  import type { VariantProps } from 'tailwind-variants/lite'
  import { cx } from 'tailwind-variants/utils'

  import { setSegmentGroupVariants } from './context'
  import { styles } from './styles'

  interface Props extends SegmentGroup.RootProps, VariantProps<typeof styles> {}

  let {
    ref = $bindable(null),
    value = $bindable(),
    children,
    class: className,
    size,
    ...props
  }: Props = $props()

  const slots = $derived(styles({ size }))

  setSegmentGroupVariants({
    get slots() {
      return slots
    },
  })
</script>

<SegmentGroup.Root
  data-component="SegmentGroup.Root"
  bind:ref
  bind:value
  class={cx(slots.root(), className)}
  {...props}
>
  {@render children?.()}
</SegmentGroup.Root>
