<script lang="ts">
  import { TagsInput } from '@ark-ui/svelte/tags-input'
  import type { VariantProps } from 'tailwind-variants/lite'
  import { cx } from 'tailwind-variants/utils'

  import { setTagsInputVariants } from './context'
  import { styles } from './styles'

  interface Props extends TagsInput.RootProps, VariantProps<typeof styles> {}

  let {
    ref = $bindable(null),
    value = $bindable(),
    inputValue = $bindable(),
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
