<script lang="ts">
  import { TagsInput } from '@ark-ui/svelte/tags-input'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useTagsInputVariants } from './context'

  interface Props extends TagsInput.ItemDeleteTriggerProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useTagsInputVariants()
</script>

<TagsInput.ItemDeleteTrigger
  data-component="TagsInput.ItemDeleteTrigger"
  bind:ref
  class={cx(tw.slots.itemDeleteTrigger(), className)}
  {...props}
>
  {@render children?.()}
</TagsInput.ItemDeleteTrigger>
