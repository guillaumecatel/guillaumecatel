<script lang="ts">
  import { TagsInput } from '@ark-ui/svelte/tags-input'
  import { cx } from 'tailwind-variants/utils'

  import { useTagsInputVariants } from './context'

  interface Props extends TagsInput.ItemPreviewProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useTagsInputVariants()
</script>

<TagsInput.ItemPreview
  data-component="TagsInput.ItemPreview"
  bind:ref
  class={cx(tw.slots.itemPreview(), className)}
  {...props}
>
  {@render children?.()}
</TagsInput.ItemPreview>
