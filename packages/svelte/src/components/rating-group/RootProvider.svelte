<script lang="ts">
  import { RatingGroup } from '@ark-ui/svelte/rating-group'
  import type { VariantProps } from 'tailwind-variants/lite'
  import { cx } from 'tailwind-variants/utils'

  import { setRatingGroupVariants } from './context'
  import { styles } from './styles'

  interface Props
    extends RatingGroup.RootProviderProps,
      VariantProps<typeof styles> {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    size,
    ...props
  }: Props = $props()

  const slots = $derived(styles({ size }))

  setRatingGroupVariants({
    get slots() {
      return slots
    },
  })
</script>

<RatingGroup.RootProvider
  data-component="RatingGroup.RootProvider"
  bind:ref
  class={cx(slots.root(), className)}
  {...props}
>
  {@render children?.()}
</RatingGroup.RootProvider>
