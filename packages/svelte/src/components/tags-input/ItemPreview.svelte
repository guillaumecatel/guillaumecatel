<script lang="ts">
  import { TagsInput, useTagsInputItemContext } from '@ark-ui/svelte/tags-input'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useTagsInputVariants } from './context'

  interface Props extends TagsInput.ItemPreviewProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useTagsInputVariants()
  const item = useTagsInputItemContext()
  // A tag of a disabled field fades with its box: it says it is disabled, as
  // the input and the buttons around it do.
  const disabled = $derived(item().disabled || undefined)
</script>

<TagsInput.ItemPreview
  aria-disabled={disabled}
  data-component="TagsInput.ItemPreview"
  bind:ref
  class={cx(tw.slots.itemPreview(), className)}
  {...props}
>
  {@render children?.()}
</TagsInput.ItemPreview>
