<script lang="ts">
  import { TagsInput } from '@ark-ui/svelte/tags-input'

  import { tagsInput } from '@guillaumecatel/recipes/components/tags-input'
  import { cx, type VariantProps } from '@guillaumecatel/recipes/lib/variants'

  import { setTagsInputVariants } from './context'

  interface Props
    extends TagsInput.RootProviderProps,
      VariantProps<typeof tagsInput> {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    size,
    ...props
  }: Props = $props()

  const slots = $derived(tagsInput({ size }))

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
