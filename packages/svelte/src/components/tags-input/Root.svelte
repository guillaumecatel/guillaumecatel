<script lang="ts">
  import { TagsInput } from '@ark-ui/svelte/tags-input'

  import { tagsInput } from '@guillaumecatel/recipes/components/tags-input'
  import { cx, type VariantProps } from '@guillaumecatel/recipes/lib/variants'

  import { setTagsInputVariants } from './context'

  interface Props extends TagsInput.RootProps, VariantProps<typeof tagsInput> {}

  let {
    ref = $bindable(null),
    value = $bindable(),
    inputValue = $bindable(),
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

<TagsInput.Root
  data-component="TagsInput.Root"
  bind:ref
  bind:value
  bind:inputValue
  class={cx(slots.root(), className)}
  {...props}
>
  {@render children?.()}
</TagsInput.Root>
