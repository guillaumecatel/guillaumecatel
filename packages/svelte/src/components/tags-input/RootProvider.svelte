<script lang="ts">
  import { TagsInput } from '@ark-ui/svelte/tags-input'
  import type { VariantProps } from 'tailwind-variants/lite'
  import { cx } from 'tailwind-variants/utils'

  import { setTagsInputVariants } from './context'
  import { styles } from './styles'

  interface Props
    extends TagsInput.RootProviderProps,
      VariantProps<typeof styles> {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    size,
    ...props
  }: Props = $props()

  const slots = $derived(styles({ size }))

  setTagsInputVariants({
    get slots() {
      return slots
    },
  })
</script>

<TagsInput.RootProvider
  data-component="TagsInput.RootProvider"
  bind:ref
  class={cx(slots.root(), className)}
  {...props}
>
  {@render children?.()}
</TagsInput.RootProvider>
